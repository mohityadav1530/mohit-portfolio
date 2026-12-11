export default function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div className="section__head reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p className="section__intro">{intro}</p>}
    </div>
  );
}
