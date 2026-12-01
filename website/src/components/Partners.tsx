import { useMemo, useState } from "react";
import { partners, type Partner } from "../data/content";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import "./Partners.css";

const filters = [
  { id: "all", label: "All kitchens" },
  { id: "veg", label: "Pure veg" },
  { id: "nonveg", label: "Non-veg" },
  { id: "mixed", label: "Thali & daily" },
] as const;
type FilterId = (typeof filters)[number]["id"];

const hues = [12, 32, 140, 200, 280, 350, 48, 100];

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

function PartnerCard({ p, i }: { p: Partner; i: number }) {
  return (
    <article className="pcard" style={{ "--h": hues[i % hues.length] } as React.CSSProperties}>
      <div className="pcard__top">
        <span className="pcard__avatar">{initials(p.name)}</span>
        <span className={`pcard__diet pcard__diet--${p.kind === "nonveg" ? "nonveg" : "veg"}`} title={p.kind === "nonveg" ? "Non-veg" : "Veg"} />
      </div>
      <span className="pcard__verified">
        <Icon name="shield" size={14} /> Verified
      </span>
      <h3>{p.name}</h3>
      <p className="pcard__headline">{p.headline}</p>
      <p className="pcard__blurb">{p.blurb}</p>
      <div className="pcard__tags">
        {p.tags.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>
    </article>
  );
}

export function Partners() {
  const [filter, setFilter] = useState<FilterId>("all");
  const list = useMemo(
    () => partners.map((p, i) => ({ p, i })).filter(({ p }) => filter === "all" || p.kind === filter),
    [filter],
  );

  return (
    <section className="section section--tint" id="partners">
      <div className="wrap">
        <div className="partners__head">
          <SectionHead
            eyebrow="Mess partner spotlight"
            title={<>Kitchens you can <em>count on</em></>}
            lead="Meet some verified kitchens known for consistency, affordability, and reliable meal service."
          />
          <div className="seg reveal" role="tablist" aria-label="Filter kitchens">
            {filters.map((f) => (
              <button key={f.id} role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="partners__grid">
          {list.map(({ p, i }) => (
            <PartnerCard key={p.name} p={p} i={i} />
          ))}
        </div>

        <div className="partners__cta reveal">
          <div>
            <h3>Ready to simplify your daily meals?</h3>
            <p>Compare nearby mess options, pick your plan, and start getting dependable home-style meals in minutes.</p>
          </div>
          <div className="partners__cta-btns">
            <a href="#packages" className="btn btn--ghost">View packages</a>
            <a href="#download" className="btn btn--primary">Download app</a>
          </div>
        </div>
        <p className="partners__fine">Partner availability may vary by locality and active service area.</p>
      </div>
    </section>
  );
}
