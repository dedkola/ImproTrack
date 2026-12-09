import type { LucideIcon } from "lucide-react";

type SectionHeadProps = {
  /** Section number shown in the badge, or an icon. */
  badge?: React.ReactNode;
  eyebrow?: string;
  title: string;
  lead: string;
  titleId?: string;
};

/** Heading row of a landing section: number and eyebrow, title, lead. */
export function SectionHead({ badge, eyebrow, title, lead, titleId }: SectionHeadProps) {
  return (
    <div className="lp-sh">
      <div>
        {eyebrow ? (
          <div className="lp-num">
            {badge ? <em aria-hidden="true">{badge}</em> : null}
            {eyebrow}
          </div>
        ) : null}
        <h2 id={titleId} className="pub-display lp-h2">
          {title}
        </h2>
      </div>
      <p>{lead}</p>
    </div>
  );
}

/** The three short points under a section's mockup. */
export function SectionPoints({
  points,
  icons,
}: {
  points: { title: string; body: string }[];
  icons: LucideIcon[];
}) {
  return (
    <div className="lp-tri">
      {points.map((point, index) => {
        const Icon = icons[index];
        return (
          <div key={point.title}>
            <h3 className="lp-h3">
              {Icon ? <Icon size={20} aria-hidden="true" /> : null}
              {point.title}
            </h3>
            <p>{point.body}</p>
          </div>
        );
      })}
    </div>
  );
}
