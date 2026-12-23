import { createProgram, rgb } from "./gl";

const SHEETS = 3;
const THREADS = 84;
const SEGMENTS = 150;

const vertex = `
attribute vec4 a; /* position along thread, side, thread in sheet, sheet */
uniform vec2 uRes; uniform float uTime, uDraw, uMid; uniform vec3 uMouse; uniform vec3 uColA[3], uColB[3];
varying vec4 vCol;
float hash(float n){ return fract(sin(n * 91.7) * 43758.5453); }

float twist(float t, float s){ return sin(t * (3.1 + s * .55) + s * 2.2 + uTime * .16); }

vec2 thread(float t, float id, float s){
  float v = id - .5;
  float c = uMid + .15 * sin(t * 3.3 + s * 1.25 + .5 + uTime * .11) + .05 * sin(t * 7.1 - s * 1.9 - uTime * .17);
  float y = c + (.40 - s * .05) * v * twist(t, s) + .018 * sin(t * 11. + v * 7. + uTime * .35);
  vec2 p = vec2(mix(-.03, 1.03, t) * uRes.x, y * uRes.y);
  vec2 d = p - uMouse.xy;
  p.y += uMouse.z * d.y / 60. * exp(-dot(d, d) / 26000.) * 46.;
  return p;
}

void main(){
  float t = a.x, id = a.z, s = a.w;
  vec2 p = thread(t, id, s), q = thread(t + .004, id, s);
  vec2 n = normalize(vec2(p.y - q.y, q.x - p.x));
  float face = twist(t, s);
  float w = mix(.55, 1.05, abs(face));
  p += n * a.y * w;
  vec3 col = mix(uColA[0], uColB[0], id);
  if (s > .5) col = mix(uColA[1], uColB[1], id);
  if (s > 1.5) col = mix(uColA[2], uColB[2], id);
  float drawn = smoothstep(0., .05, uDraw * 1.4 - hash(id * 77. + s) * .35 - t);
  vCol = vec4(col, drawn * mix(.95, .6, abs(face)));
  gl_Position = vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0., 1.);
}`;

const fragment = `
precision mediump float; varying vec4 vCol;
void main(){ gl_FragColor = vec4(vCol.rgb * vCol.a, vCol.a); }`;

/** Two colours per sheet; threads grade from one to the other. */
export type SilkColors = [string, string][];

function buildThreads() {
  const data: number[] = [];
  for (let s = 0; s < SHEETS; s++) {
    for (let i = 0; i < THREADS; i++) {
      const id = i / (THREADS - 1);
      for (let k = 0; k < SEGMENTS; k++) {
        const t = k / (SEGMENTS - 1);
        // Repeated end points join the threads into one strip without visible links.
        if (k === 0) data.push(t, -1, id, s);
        data.push(t, -1, id, s, t, 1, id, s);
        if (k === SEGMENTS - 1) data.push(t, 1, id, s);
      }
    }
  }
  return new Float32Array(data);
}

/** Sheets of fine silk threads that twist slowly and part around the pointer. */
export class Silk {
  draw = 0;
  time = 0;
  mouse = { x: -999, y: -999, force: 0 };
  private canvas: HTMLCanvasElement;
  private gl: WebGLRenderingContext;
  private program: WebGLProgram;
  private count: number;

  static create(canvas: HTMLCanvasElement, colors: SilkColors, mid: number) {
    const gl = canvas.getContext("webgl", { antialias: true, premultipliedAlpha: true });
    return gl ? new Silk(canvas, gl, colors, mid) : null;
  }

  private constructor(canvas: HTMLCanvasElement, gl: WebGLRenderingContext, colors: SilkColors, mid: number) {
    this.canvas = canvas;
    this.gl = gl;
    this.program = createProgram(gl, vertex, fragment);

    const data = buildThreads();
    this.count = data.length / 4;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const a = gl.getAttribLocation(this.program, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform3fv(this.u("uColA"), colors.flatMap(([from]) => rgb(from)));
    gl.uniform3fv(this.u("uColB"), colors.flatMap(([, to]) => rgb(to)));
    gl.uniform1f(this.u("uMid"), mid);
    this.resize();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, this.canvas.clientWidth);
    const h = Math.max(1, this.canvas.clientHeight);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    this.gl.uniform2f(this.u("uRes"), w, h);
    this.render();
  }

  render() {
    const { gl, mouse } = this;
    gl.uniform1f(this.u("uTime"), this.time);
    gl.uniform1f(this.u("uDraw"), this.draw);
    gl.uniform3f(this.u("uMouse"), mouse.x, mouse.y, mouse.force);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, this.count);
  }

  destroy() {
    this.gl.deleteProgram(this.program);
  }

  private u(name: string) {
    return this.gl.getUniformLocation(this.program, name);
  }
}
