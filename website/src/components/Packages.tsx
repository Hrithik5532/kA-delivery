import { useState } from "react";
import { contact, packages, trust } from "../data/content";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import "./Packages.css";

const tabs = [
  { id: "all", label: "All plans" },
  { id: "monthly", label: "Monthly" },
  { id: "daily", label: "Daily" },
] as const;
type Tab = (typeof tabs)[number]["id"];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function Packages() {
  const [tab, setTab] = useState<Tab>("all");
  const list = packages.filter((p) => tab === "all" || p.category === tab);

  return (
    <section className="section" id="packages">
      <div className="wrap">
        <div className="pk__head">
          <SectionHead
            eyebrow="Packages"
            title={<>Plans that fit your <em>routine</em></>}
            lead="Choose a plan that matches your budget and meal frequency. Switch anytime."
          />
          <div className="seg reveal" role="tablist" aria-label="Plan type">
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pk__grid">
          {list.map((p) => {
            const meals = Number(p.stats.find((s) => s.label === "Meals")?.value ?? 0);
            return (
              <article key={p.id} className={`pk${p.featured ? " pk--featured" : ""}`}>
                <div className="pk__top">
                  <span className="pk__badge">{p.badge}</span>
                  {p.featured && <span className="pk__pop"><Icon name="star" size={14} /> Most popular</span>}
                </div>
                <h3>{p.name}</h3>
                <p className="pk__pitch">{p.pitch}</p>
                <div className="pk__price">
                  <small>Starting from</small>
                  <strong>{inr(p.price)}</strong>
                  {meals > 0 && <span>≈ {inr(Math.round(p.price / meals))} / meal</span>}
                </div>
                <div className="pk__stats">
                  {p.stats.map((s) => (
                    <div key={s.label}><b>{s.value}</b><small>{s.label}</small></div>
                  ))}
                </div>
                <div className="pk__tiffin">
                  <span><Icon name="bowl" size={16} /> {p.tiffin}</span>
                  <ul>{p.contents.map((c) => <li key={c}>{c}</li>)}</ul>
                </div>
                <ul className="pk__perks">
                  {p.perks.map((x) => <li key={x}><Icon name="check" size={16} /> {x}</li>)}
                </ul>
                <a className={`btn ${p.featured ? "btn--primary" : "btn--ghost"}`} href={contact.playStore} target="_blank" rel="noreferrer">
                  Get this plan <Icon name="arrow" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="trust reveal">
          {trust.map((t) => (
            <div key={t.title} className="trust__item">
              <span><Icon name={t.icon} size={22} /></span>
              <div>
                <strong>{t.title}</strong>
                <small>{t.text}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
