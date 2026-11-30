import { comparison, features } from "../data/content";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import "./Features.css";

export function Features() {
  return (
    <section className="section" id="features">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="App features"
          title={<>Mess life, <em>upgraded</em></>}
          lead="See the difference when your daily meals are organized, verified, and easy to manage."
        />

        <div className="feat">
          {features.map((f, i) => (
            <article key={f.title} className="feat__item reveal" style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
              <span className="feat__icon"><Icon name={f.icon} size={24} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>

        <div className="compare reveal">
          <div className="compare__col compare__col--without">
            <h3>Without Khana Anywhere</h3>
            <ul>
              {comparison.without.map((c) => (
                <li key={c}><span><Icon name="x" size={14} /></span>{c}</li>
              ))}
            </ul>
          </div>
          <div className="compare__vs" aria-hidden="true">vs</div>
          <div className="compare__col compare__col--with">
            <h3>With Khana Anywhere</h3>
            <ul>
              {comparison.with.map((c) => (
                <li key={c}><span><Icon name="check" size={14} /></span>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
