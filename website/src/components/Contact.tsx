import { useState, type FormEvent } from "react";
import { contact } from "../data/content";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import "./Contact.css";

type Mode = "contact" | "partner";

const fieldsFor: Record<Mode, { name: string; label: string; type?: string; textarea?: boolean; wide?: boolean; placeholder: string }[]> = {
  contact: [
    { name: "name", label: "Your name", placeholder: "e.g. Priya Patil" },
    { name: "phone", label: "Phone", type: "tel", placeholder: "10-digit mobile" },
    { name: "area", label: "Your locality", placeholder: "e.g. Cidco N-5", wide: true },
    { name: "message", label: "Message", textarea: true, placeholder: "Plans, feedback, or request your area…" },
  ],
  partner: [
    { name: "name", label: "Owner name", placeholder: "Your full name" },
    { name: "mess", label: "Mess / kitchen name", placeholder: "e.g. Annapurna Bhojnalya" },
    { name: "phone", label: "Phone", type: "tel", placeholder: "10-digit mobile" },
    { name: "area", label: "Kitchen location", placeholder: "Locality, city" },
    { name: "message", label: "Tell us about your mess", textarea: true, placeholder: "Daily capacity, veg/non-veg, timings…" },
  ],
};

export function Contact() {
  const [mode, setMode] = useState<Mode>("contact");
  const [sent, setSent] = useState<{ mode: Mode; url: string } | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const title = mode === "partner" ? "Partner enquiry" : "Website enquiry";
    const lines = fieldsFor[mode].map((f) => `${f.label}: ${String(data.get(f.name) ?? "").trim()}`);
    const url = `${contact.whatsapp}?text=${encodeURIComponent(`${title}\n${lines.join("\n")}`)}`;
    setSent({ mode, url });
    window.open(url, "_blank", "noopener");
  };

  return (
    <section className="section section--tint" id="contact">
      <div className="wrap contact">
        <div className="contact__info">
          <SectionHead
            eyebrow="Contact us"
            title={<>Let's build it <em>together</em></>}
            lead="Hungry for consistency or ready to grow your mess? We connect busy diners with trusted mess partners so food is reliable, affordable, and on time."
          />
          <ul className="contact__list reveal">
            <li>
              <span><Icon name="phone" size={20} /></span>
              <div>
                <small>Call us</small>
                {contact.phones.map((p, i) => (
                  <a key={p} href={`tel:+91${p}`}>{p}{i < contact.phones.length - 1 ? " / " : ""}</a>
                ))}
              </div>
            </li>
            <li>
              <span><Icon name="mail" size={20} /></span>
              <div>
                <small>Email</small>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
            </li>
            <li>
              <span><Icon name="pin" size={20} /></span>
              <div>
                <small>Visit</small>
                <a href={contact.mapUrl} target="_blank" rel="noreferrer">{contact.address}</a>
              </div>
            </li>
          </ul>
        </div>

        <div className="contact__panel reveal">
          <div className="seg contact__seg" role="tablist" aria-label="Form type">
            <button role="tab" aria-selected={mode === "contact"} onClick={() => { setMode("contact"); setSent(null); }}>
              General enquiry
            </button>
            <button role="tab" aria-selected={mode === "partner"} onClick={() => { setMode("partner"); setSent(null); }}>
              Partner with us
            </button>
          </div>

          {sent ? (
            <div className="contact__done">
              <span className="contact__done-icon"><Icon name="check" size={30} /></span>
              <h3>{sent.mode === "partner" ? "Thanks for your partnership interest." : "Thanks, your message is ready."}</h3>
              <p>
                We've opened WhatsApp with your details filled in — just hit send and our team will connect with you shortly.
              </p>
              <div className="contact__done-btns">
                <a className="btn btn--primary" href={sent.url} target="_blank" rel="noreferrer"><Icon name="chat" /> Open WhatsApp again</a>
                <button className="btn btn--ghost" onClick={() => setSent(null)}>Send another</button>
              </div>
            </div>
          ) : (
            <form key={mode} className="contact__form" onSubmit={onSubmit}>
              {fieldsFor[mode].map((f) => (
                <label key={f.name} className={f.textarea || f.wide ? "full" : ""}>
                  <span>{f.label}</span>
                  {f.textarea ? (
                    <textarea name={f.name} rows={4} placeholder={f.placeholder} required />
                  ) : (
                    <input
                      name={f.name}
                      type={f.type ?? "text"}
                      placeholder={f.placeholder}
                      required
                      {...(f.type === "tel" ? { pattern: "[0-9 +]{10,14}", inputMode: "numeric" as const } : {})}
                    />
                  )}
                </label>
              ))}
              <button className="btn btn--primary full" type="submit">
                {mode === "partner" ? "Apply as a partner" : "Send message"} <Icon name="arrow" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
