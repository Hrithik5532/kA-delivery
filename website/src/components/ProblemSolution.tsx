import { problem } from "../data/content";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";
import "./ProblemSolution.css";

export function ProblemSolution() {
  return (
    <section className="section" id="why">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="The problem we solve"
          title={<>Daily meals shouldn't be a <em>daily puzzle</em></>}
        />
        <div className="ps">
          <article className="ps__problem reveal">
            <span className="ps__tag">For mess partners</span>
            <h3>{problem.msp.title}</h3>
            <p>{problem.msp.text}</p>
          </article>
          <article className="ps__problem reveal">
            <span className="ps__tag">For diners</span>
            <h3>{problem.consumer.title}</h3>
            <p>{problem.consumer.text}</p>
          </article>
          <article className="ps__solution reveal">
            <span className="ps__tag ps__tag--solution">
              <Icon name="spark" size={14} /> Our solution
            </span>
            <p className="ps__statement">{problem.solution}</p>
            <ul>
              {problem.points.map((pt) => (
                <li key={pt}>
                  <Icon name="check" size={18} /> {pt}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
