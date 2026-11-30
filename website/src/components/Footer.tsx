import { contact, navLinks } from "../data/content";
import { Icon } from "./Icon";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__big" aria-hidden="true">khana anywhere</div>
        <div className="footer__grid">
          <div className="footer__brand">
            <img src="/images/logo.png" alt="Khana Anywhere logo" width={56} height={56} />
            <p>Homely meals on subscription from trusted local kitchens in Aurangabad.</p>
            <div className="footer__social">
              {contact.socials.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}>
                  <Icon name={s.name.toLowerCase()} size={20} />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Footer">
            <h4>Explore</h4>
            {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <div>
            <h4>Get in touch</h4>
            {contact.phones.map((p) => <a key={p} href={`tel:+91${p}`}>+91 {p}</a>)}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <div>
            <h4>Get the app</h4>
            <a className="btn btn--light btn--sm" href={contact.playStore} target="_blank" rel="noreferrer">
              <Icon name="play" /> Google Play
            </a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Khana Anywhere. All rights reserved.</span>
          <span>Made with ghee &amp; love in Chh. Sambhajinagar</span>
        </div>
      </div>
    </footer>
  );
}
