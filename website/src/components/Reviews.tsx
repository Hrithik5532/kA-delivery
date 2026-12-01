import { endorsements, reviews, type Review } from "../data/content";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import "./Reviews.css";

function Stars({ n }: { n: number }) {
  return (
    <span className="stars" aria-label={`${n} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" size={15} className={i < n ? "on" : ""} />
      ))}
    </span>
  );
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="rv">
      <Stars n={r.rating} />
      <blockquote>{r.text}</blockquote>
      <figcaption>
        <span className="rv__avatar">{r.name[0]}</span>
        <span>
          <strong>{r.name}</strong>
          <small>Google Play · {r.meta}</small>
        </span>
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  const rowA = reviews.slice(0, 5);
  const rowB = reviews.slice(5);
  return (
    <section className="section section--tint" id="reviews">
      <div className="wrap">
        <div className="rv__head">
          <SectionHead
            eyebrow="Loved in Sambhajinagar"
            title={<>What people are <em>saying</em></>}
          />
          <div className="rv__score reveal">
            <strong>4.8</strong>
            <div>
              <Stars n={5} />
              <small>Average rating on Google Play</small>
            </div>
          </div>
        </div>

        <div className="endorse">
          {endorsements.map((e, i) => (
            <figure key={e.by} className={`endorse__item reveal${i === 0 ? " endorse__item--lead" : ""}`}>
              <Icon name="quote" size={28} />
              <blockquote>{e.quote}</blockquote>
              <figcaption>
                <strong>{e.by}</strong>
                <span>{e.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="marquee" aria-label="Google Play reviews">
        <div className="marquee__row">
          {[...rowA, ...rowA].map((r, i) => <ReviewCard key={i} r={r} />)}
        </div>
        <div className="marquee__row marquee__row--rev">
          {[...rowB, ...rowB, ...rowB].map((r, i) => <ReviewCard key={i} r={r} />)}
        </div>
      </div>
    </section>
  );
}
