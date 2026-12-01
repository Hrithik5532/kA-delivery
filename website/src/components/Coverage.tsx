import { Icon } from "./Icon";
import "./Coverage.css";

export function Coverage() {
  return (
    <section className="coverage">
      <div className="wrap">
        <div className="coverage__card reveal">
          <div className="coverage__map" aria-hidden="true">
            <span className="coverage__ring coverage__ring--1" />
            <span className="coverage__ring coverage__ring--2" />
            <span className="coverage__ring coverage__ring--3" />
            <span className="coverage__pin">
              <Icon name="pin" size={28} />
            </span>
          </div>
          <div className="coverage__copy">
            <span className="eyebrow">Service coverage</span>
            <h2>
              Now serving <em>Aurangabad</em>
            </h2>
            <p>We expand locality by locality with verified partners and quality checks at each stage.</p>
            <ul>
              <li><Icon name="check" size={18} /> Live in selected areas of Aurangabad, Maharashtra</li>
              <li><Icon name="check" size={18} /> New localities added with verified partner onboarding</li>
              <li><Icon name="check" size={18} /> Area requests directly influence upcoming launches</li>
            </ul>
            <div className="coverage__meta">
              <div><small>Current focus</small><strong>High-demand city zones</strong></div>
              <div><small>Rollout model</small><strong>Local support + partner verification</strong></div>
            </div>
            <div className="coverage__ctas">
              <a href="#contact" className="btn btn--light">Request your area</a>
              <a href="#contact" className="btn coverage__ghost">Become a partner <Icon name="arrow" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
