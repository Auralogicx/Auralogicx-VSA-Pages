import './SectionHeading.css';

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center', // 'center' | 'left'
  dark = false
}) {
  return (
    <div className={`section-heading section-heading--${align} ${dark ? 'section-heading--dark' : ''}`}>
      {badge && (
        <span className={`badge ${dark ? 'badge--dark' : 'badge--accent'} section-heading__badge`}>
          {badge}
        </span>
      )}
      {title && <h2 className="section-heading__title">{title}</h2>}
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
}
