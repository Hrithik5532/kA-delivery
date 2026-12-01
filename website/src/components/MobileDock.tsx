import { contact } from "../data/content";
import { Icon } from "./Icon";
import "./MobileDock.css";

export function MobileDock() {
  return (
    <nav className="dock" aria-label="Quick actions">
      <a href={contact.playStore} target="_blank" rel="noreferrer"><Icon name="play" size={18} /> Get app</a>
      <a href={`tel:+91${contact.phones[0]}`}><Icon name="phone" size={18} /> Call</a>
      <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="dock__wa"><Icon name="chat" size={18} /> WhatsApp</a>
    </nav>
  );
}
