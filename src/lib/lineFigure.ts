import { THREADS, type Figure, type WorkLook } from "./figures";
import { createProgram, rgb } from "./gl";

const SEGMENTS = 200;
const STRIDE = 9;

const vertex = `
attribute vec4 aPos, bPos; attribute vec3 aNext, bNext; attribute vec2 aMeta; /* side, thread */
uniform vec2 uRes, uTurn; uniform float uMorph, uTiltA, uTiltB;
uniform vec3 uLineA, uAccA, uLineB, uAccB;
varying vec4 vCol;

vec3 turn(vec3 p, float tilt){
  float cy = cos(uTurn.x), sy = sin(uTurn.x), cx = cos(uTurn.y + tilt), sx = sin(uTurn.y + tilt);
  p = vec3(p.x * cy + p.z * sy, p.y, p.z * cy - p.x * sy);
  return vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
}
vec3 place(vec3 a, vec3 b, float m){
  vec3 p = mix(turn(a, uTiltA), turn(b, uTiltB), m);
  float bend = m * (1. - m) * 4.;
  float c = cos(bend * .9), s = sin(bend * .9);
  p.xy = mat2(c, s, -s, c) * p.xy * (1. + bend * .18);
  float scale = min(uRes.x, uRes.y * .92) * .36 / (1. - p.z * .16);
  return vec3(p.xy * scale + uRes * .5, p.z);
}
void main(){
  float m = smoothstep(0., 1., uMorph * 1.5 - aMeta.y * .5);
  vec3 p = place(aPos.xyz, bPos.xyz, m), q = place(aNext, bNext, m);
  vec2 d = q.xy - p.xy;
  vec2 n = length(d) > .0001 ? normalize(vec2(-d.y, d.x)) : vec2(0.);
  p.xy += n * aMeta.x * .75;
  vec3 col = mix(mix(uLineA, uAccA, aPos.w), mix(uLineB, uAccB, bPos.w), m);
  vCol = vec4(col, clamp(.66 + p.z * .45, .25, 1.));
  gl_Position = vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0., 1.);
}`;

const fragment = `
precision mediump float; varying vec4 vCol;
void main(){ gl_FragColor = vec4(vCol.rgb * vCol.a, vCol.a); }`;

function build(figure: Figure) {
  const out: number[] = [];
  for (let i = 0; i < THREADS; i++) {
    for (let k = 0; k <= SEGMENTS; k++) {
      const t = k / SEGMENTS;
      const [x, y, z, accent] = figure(i, t);
      // At the last point, extend the previous direction instead of running past the end.
      const near = figure(i, k < SEGMENTS ? t + 0.002 : t - 0.002);
      const sign = k < SEGMENTS ? 1 : -1;
      const next = [x + (near[0] - x) * sign, y + (near[1] - y) * sign, z + (near[2] - z) * sign];
      const push = (side: number) => out.push(x, y, z, accent, ...next, side, i / THREADS);
      if (k === 0) push(-1);
      push(-1);
      push(1);
      if (k === SEGMENTS) push(1);
    }
  }
  return new Float32Array(out);
}

/** Draws one line figure and morphs, thread by thread, into the next. */
export class LineFigure {
  morph = 1;
  turn = { x: 0, y: 0 };
  private canvas: HTMLCanvasElement;
  private gl: WebGLRenderingContext;
  private program: WebGLProgram;
  private buffers = new Map<Figure, WebGLBuffer>();
  private from: WorkLook;
  private to: WorkLook;

  static create(canvas: HTMLCanvasElement, look: WorkLook) {
    const gl = canvas.getContext("webgl", { antialias: true, premultipliedAlpha: true });
    return gl ? new LineFigure(canvas, gl, look) : null;
  }

  private constructor(canvas: HTMLCanvasElement, gl: WebGLRenderingContext, look: WorkLook) {
    this.canvas = canvas;
    this.gl = gl;
    this.from = this.to = look;
    this.program = createProgram(gl, vertex, fragment);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.resize();
  }

  show(look: WorkLook) {
    this.from = this.to;
    this.to = look;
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
    const { gl, from, to } = this;
    this.bind("a", from.figure);
    this.bind("b", to.figure);
    gl.uniform1f(this.u("uMorph"), this.morph);
    gl.uniform2f(this.u("uTurn"), this.turn.x, this.turn.y);
    gl.uniform1f(this.u("uTiltA"), from.tilt);
    gl.uniform1f(this.u("uTiltB"), to.tilt);
    gl.uniform3fv(this.u("uLineA"), rgb(from.line));
    gl.uniform3fv(this.u("uAccA"), rgb(from.accent));
    gl.uniform3fv(this.u("uLineB"), rgb(to.line));
    gl.uniform3fv(this.u("uAccB"), rgb(to.accent));
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, THREADS * (SEGMENTS + 2) * 2);
  }

  destroy() {
    this.buffers.forEach((b) => this.gl.deleteBuffer(b));
    this.gl.deleteProgram(this.program);
  }

  private bind(prefix: "a" | "b", figure: Figure) {
    const { gl } = this;
    let buffer = this.buffers.get(figure);
    if (!buffer) {
      buffer = gl.createBuffer()!;
      this.buffers.set(figure, buffer);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, build(figure), gl.STATIC_DRAW);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    for (const [name, size, offset] of [["Pos", 4, 0], ["Next", 3, 4], ["Meta", 2, 7]] as const) {
      const location = gl.getAttribLocation(this.program, prefix + name);
      if (location < 0) continue; // thread data is shared, so there is no bMeta
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, STRIDE * 4, offset * 4);
    }
  }

  private u(name: string) {
    return this.gl.getUniformLocation(this.program, name);
  }
}
