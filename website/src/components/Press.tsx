import { useEffect, useState } from "react";
import { press, stats } from "../data/content";
import { CountUp } from "./CountUp";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import "./Press.css";

export function Press() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="section" id="press">
      <div className="wrap">
        <div className="stats reveal">
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <strong><CountUp to={s.value} decimals={s.decimals} suffix={s.suffix} /></strong>
              <span className="stats__label">{s.label}</span>
            </div>
          ))}
        </div>

        <SectionHead eyebrow="Media coverage" title={<>Featured in the <em>press</em></>} />
        <div className="press">
          {press.map((p, i) => (
            <button key={p.img} className="press__item reveal" onClick={() => setOpen(i)}>
              <span className="press__img"><img src={p.img} alt="" loading="lazy" /></span>
              <span className="press__meta">
                <span className="chip">{p.tag}</span>
                <strong>{p.outlet}</strong>
                <span lang="mr">{p.headline}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={press[open].outlet} onClick={() => setOpen(null)}>
          <button className="lightbox__close" aria-label="Close" onClick={() => setOpen(null)}>
            <Icon name="x" />
          </button>
          <img src={press[open].img} alt={`${press[open].outlet} article: ${press[open].headline}`} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
