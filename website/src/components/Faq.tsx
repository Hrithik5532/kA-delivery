import { useState } from "react";
import { contact, faqs } from "../data/content";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import "./Faq.css";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section" id="faq">
      <div className="wrap faq">
        <div>
          <SectionHead
            eyebrow="FAQ"
            title={<>Questions, <em>answered</em></>}
            lead="Quick answers to help you get started and choose the right plan."
          />
          <a className="btn btn--ghost reveal" href={contact.whatsapp} target="_blank" rel="noreferrer">
            <Icon name="chat" /> Still curious? Ask on WhatsApp
          </a>
        </div>
        <div className="faq__list">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq__item reveal${isOpen ? " is-open" : ""}`}>
                <h3>
                  <button aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                    {f.q}
                    <span className="faq__icon"><Icon name="plus" size={18} /></span>
                  </button>
                </h3>
                <div id={`faq-${i}`} className="faq__a" role="region">
                  <div><p>{f.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
