import { useState } from "react";
import { weeklyMenu } from "../data/content";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import "./WeeklyMenu.css";

export function WeeklyMenu() {
  const [active, setActive] = useState(0);
  const meal = weeklyMenu[active];

  return (
    <section className="section" id="menu">
      <div className="wrap">
        <SectionHead
          eyebrow="Sample meal plan"
          title={<>A week of <em>balanced</em>, homely meals</>}
          lead="Menus are designed for everyday routines, with rotating items by partner kitchen and time slot."
        />

        <div className="menu reveal">
          <div className="menu__days" role="tablist" aria-label="Day of the week">
            {weeklyMenu.map((m, i) => (
              <button
                key={m.day}
                role="tab"
                aria-selected={i === active}
                className="menu__day"
                onClick={() => setActive(i)}
              >
                <span className="menu__day-short">{m.day.slice(0, 3)}</span>
                <span className={`menu__slot menu__slot--${m.slot.toLowerCase()}`}>{m.slot}</span>
              </button>
            ))}
          </div>

          <article className="menu__card" key={meal.day} role="tabpanel">
            <div className="menu__thali" aria-hidden="true">
              {meal.items.map((item, i) => (
                <span key={item} className={`menu__bowl menu__bowl--${i}`}>
                  {item}
                </span>
              ))}
              <span className="menu__center">
                <Icon name="bowl" size={34} />
              </span>
            </div>
            <div className="menu__detail">
              <span className="chip">
                <Icon name={meal.slot === "Lunch" ? "sun" : "moon"} size={14} /> {meal.day} · {meal.slot}
              </span>
              <h3>{meal.note}</h3>
              <ul>
                {meal.items.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={18} /> {item}
                  </li>
                ))}
              </ul>
              <p className="menu__fine">Sample menu only. Actual items vary by partner and day.</p>
              <a href="#packages" className="btn btn--ghost btn--sm">
                Explore meal packages <Icon name="arrow" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
