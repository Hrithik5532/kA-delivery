import { contact } from "../data/content";
import { Icon } from "./Icon";
import "./Download.css";

export function Download() {
  return (
    <section className="dl" id="download">
      <div className="wrap">
        <div className="dl__card reveal">
          <div className="dl__copy">
            <span className="eyebrow">Download the app</span>
            <h2>Your next meal is <em>one tap</em> away.</h2>
            <p>Join 10,000+ students and professionals eating better every day. Rated 4.7+ on Google Play.</p>
            <div className="dl__ctas">
              <a className="btn btn--light" href={contact.playStore} target="_blank" rel="noreferrer">
                <Icon name="play" /> Get it on Google Play
              </a>
              <a className="btn dl__ghost" href={contact.whatsapp} target="_blank" rel="noreferrer">
                <Icon name="chat" /> Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="dl__phones" aria-hidden="true">
            <img src="/images/screenshot-4.jpg" alt="" loading="lazy" />
            <img src="/images/screenshot-8.jpg" alt="" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
