import { skills } from "../data";

export function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="wrap">
        <h2>What I work with</h2>
        <dl>
          {skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
