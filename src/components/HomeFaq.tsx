import { HOME_FAQ } from "@/lib/faq";

export function HomeFaq() {
  return (
    <section className="section tnds-faq" id="faq" aria-labelledby="faq-title">
      <div className="section-heading">
        <h2 id="faq-title">Frequently asked questions</h2>
      </div>
      <div className="tnds-faq-list">
        {HOME_FAQ.map(({ question, answer }) => (
          <details className="tnds-faq-item" key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
