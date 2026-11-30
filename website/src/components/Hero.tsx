import { contact, weeklyMenu } from "../data/content";
import { Icon } from "./Icon";
import "./Hero.css";

const ribbon = ["Dal Tadka", "Paneer Curry", "Khichdi & Kadhi", "Veg Pulao", "Chana Masala", "Lemon Rice", "Sambar", "Dalbati", "Poha Nashta", "Soft Rotis", "Jeera Rice"];

export function Hero() {
  const today = weeklyMenu[0];
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <span className="hero__badge reveal">
            <span className="hero__dot" /> Trusted by 500+ mess providers in Aurangabad
          </span>
          <h1 className="reveal">
            Ghar ka khana,
            <br />
            <em>wherever</em> you are.
          </h1>
          <p className="hero__lead reveal">
            Homely meals on subscription from verified local kitchens — simple, affordable and reliable. One membership, 100+ messes.
          </p>
          <div className="hero__ctas reveal">
            <a className="btn btn--primary" href={contact.playStore} target="_blank" rel="noreferrer">
              <Icon name="play" /> Download on Google Play
            </a>
            <a className="btn btn--ghost" href="#packages">
              See plans from ₹50 <Icon name="arrow" />
            </a>
          </div>
          <dl className="hero__proof reveal">
            <div>
              <dt>4.8★</dt>
              <dd>Play Store</dd>
            </div>
            <div>
              <dt>2 lakh+</dt>
              <dd>Meals served</dd>
            </div>
            <div>
              <dt>10k+</dt>
              <dd>Downloads</dd>
            </div>
          </dl>
        </div>

        <div className="hero__visual reveal" aria-hidden="true">
          <div className="hero__plate">
            <div className="hero__phone">
              <img src="/images/screenshot-6.jpg" alt="" />
            </div>
          </div>

          <div className="hero__float hero__float--menu">
            <span className="hero__float-label">
              <Icon name="bowl" size={16} /> Today's {today.slot.toLowerCase()}
            </span>
            <ul>
              {today.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>

          <div className="hero__float hero__float--verified">
            <span className="hero__float-icon">
              <Icon name="shield" size={20} />
            </span>
            <div>
              <strong>Verified kitchen</strong>
              <small>Hygiene checked</small>
            </div>
          </div>

          <div className="hero__float hero__float--price">
            <small>Monthly from</small>
            <strong>₹2,400</strong>
            <small>60 meals · ₹40/meal</small>
          </div>
        </div>
      </div>

      <div className="ribbon" aria-hidden="true">
        <div className="ribbon__track">
          {[...ribbon, ...ribbon].map((r, i) => (
            <span key={i}>
              {r} <Icon name="leaf" size={16} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
