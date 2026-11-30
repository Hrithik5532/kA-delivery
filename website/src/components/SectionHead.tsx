import type { ReactNode } from "react";

type Props = { eyebrow: string; title: ReactNode; lead?: ReactNode; center?: boolean };

export function SectionHead({ eyebrow, title, lead, center }: Props) {
  return (
    <header className={`shead reveal${center ? " shead--center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </header>
  );
}
