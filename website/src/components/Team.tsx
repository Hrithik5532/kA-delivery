import { audiences, team } from "../data/content";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import "./Team.css";

export function About() {
  return (
    <section className="section section--tint" id="about">
      <div className="wrap">
        <div className="about">
          <div className="about__copy">
            <SectionHead
              eyebrow="About us"
              title={<>Homely meals, <em>beautifully</em> organized</>}
              lead="We make daily meals predictable for diners and profitable for mess partners. From discovery to subscription, we handle verification, quality checks, and support so everyone eats with confidence."
            />
            <ul className="about__ticks reveal">
              {["Verified mess partners", "Reliable daily delivery", "Flexible plans", "Local support"].map((t) => (
                <li key={t}><Icon name="check" size={16} /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="about__cards">
            {audiences.map((a, i) => (
              <article key={a.title} className="about__card reveal">
                <span className="about__icon"><Icon name={["users", "store", "heart"][i]} /></span>
                <div>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="team__head">
          <SectionHead
            eyebrow="Our team"
            title={<>The people behind your <em>plate</em></>}
            lead="Led by operators and builders focused on reliable meals, partner success, and customer trust."
          />
        </div>
        <div className="team">
          {team.map((m, i) => (
            <article key={m.name} className={`member reveal${i === 0 ? " member--lead" : ""}`}>
              <div className="member__photo">
                <img src={m.img} alt={m.name} loading="lazy" />
              </div>
              <div className="member__body">
                <h3>{m.name}</h3>
                <span className="member__role">{m.role}</span>
                <p>{m.bio}</p>
                <div className="member__skills">
                  {m.skills.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
