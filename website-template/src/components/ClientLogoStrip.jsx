import './ClientLogoStrip.css';

export default function ClientLogoStrip({ clients = [] }) {
  const activeClients = clients.filter((c) => c.published !== false);

  if (!activeClients.length) return null;

  return (
    <div className="client-strip">
      <p className="client-strip__title">Trusted by Leading Organizations Across Industries</p>
      <div className="client-strip__track-wrapper">
        <div className="client-strip__track">
          {activeClients.map((client) => (
            <div key={client.id} className="client-strip__item">
              {client.logo ? (
                <img src={client.logo} alt={client.name} className="client-strip__logo" />
              ) : (
                <span className="client-strip__name">{client.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
