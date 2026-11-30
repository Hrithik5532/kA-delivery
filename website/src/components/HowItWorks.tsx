import { useEffect, useState } from "react";
import { appScreens, steps } from "../data/content";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import "./HowItWorks.css";

export function HowItWorks() {
  const [screen, setScreen] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setScreen((s) => (s + 1) % appScreens.length), 3200);
    return () => window.clearInterval(id);
  }, [paused]);

  const go = (d: number) => setScreen((s) => (s + d + appScreens.length) % appScreens.length);
  const current = appScreens[screen];

  return (
    <section className="section section--tint" id="how">
      <div className="wrap how">
        <div className="how__steps">
          <SectionHead
            eyebrow="How it works"
            title={<>From hungry to <em>fed</em> in four steps</>}
            lead="Choose a plan, pick verified mess providers, and enjoy homely meals without the daily hassle."
          />
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} className="reveal">
                <span className="how__num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="how__device reveal" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="how__phone">
            {appScreens.map((s, i) => (
              <img key={s.src} src={s.src} alt={`App screen: ${s.title}`} className={i === screen ? "is-active" : ""} />
            ))}
          </div>
          <div className="how__caption" aria-live="polite">
            <strong>{current.title}</strong>
            <span>{current.text}</span>
          </div>
          <div className="how__controls">
            <button onClick={() => go(-1)} aria-label="Previous screen"><Icon name="left" size={18} /></button>
            <div className="how__dots">
              {appScreens.map((s, i) => (
                <button key={s.src} aria-label={`Show ${s.title}`} aria-current={i === screen} onClick={() => setScreen(i)} />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next screen"><Icon name="right" size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
