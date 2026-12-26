import { WHATSAPP_NUMBER } from "@/data/contact";
import type { Faq } from "@/data/faqs";
import type { PageText } from "@/data/text";
import styles from "./FaqList.module.css";

export default function FaqList({ faqs, t }: { faqs: Faq[]; t: PageText }) {
  return (
    <div className={styles.panel}>
      <h2>{t.faqTitle}</h2>
      <div>
        {faqs.map((faq, i) => (
          // The shared name lets the browser keep one answer open at a time.
          <details key={faq.question} name="faq" open={i === 0}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
      {WHATSAPP_NUMBER && (
        <p className={styles.footer}>
          {t.somethingElse}{" "}
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener">
            {t.messageUs}
          </a>
        </p>
      )}
    </div>
  );
}
