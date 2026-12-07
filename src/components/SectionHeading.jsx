import ScrollReveal from './ScrollReveal';

export default function SectionHeading({ badge, title, subtitle, light = false }) {
  return (
    <ScrollReveal>
      <div className="section-header">
        {badge && <span className="section-badge">{badge}</span>}
        <h2 className="section-title">{title}</h2>
        <div className="accent-line" />
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
    </ScrollReveal>
  );
}
