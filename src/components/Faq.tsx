import { faqs } from "../data";

export function Faq() {
  return (
    <section className="faq wrap" id="faq">
      <h2>Questions people ask</h2>
      <div>
        {faqs.map((f, i) => (
          <details key={f.q} name="faq" open={i === 0}>
            <summary>{f.q}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14" /><path d="M10 3v14" /></svg></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
