import './ServiceCard.css';

export default function ServiceCard({
  service,
  onLearnMore
}) {
  const { title, shortDesc, icon, badge } = service;

  return (
    <div className="service-card card">
      <div className="service-card__top">
        <div className="service-card__icon-box">
          {icon || '⚡'}
        </div>
        {badge && (
          <span className="badge badge--accent service-card__badge">
            {badge}
          </span>
        )}
      </div>

      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__desc">{shortDesc}</p>

      <div className="service-card__bottom">
        <button
          type="button"
          className="service-card__link-btn"
          onClick={() => onLearnMore && onLearnMore(service)}
        >
          Explore Details <span className="service-card__arrow">→</span>
        </button>
      </div>
    </div>
  );
}
