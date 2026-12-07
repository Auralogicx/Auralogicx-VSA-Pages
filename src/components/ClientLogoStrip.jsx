import { useEffect, useState } from 'react';
import { getClients } from '../utils/storage';

export default function ClientLogoStrip() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    setClients(getClients(true));
  }, []);

  if (clients.length === 0) return null;

  // Double the list for seamless marquee
  const doubled = [...clients, ...clients];

  return (
    <div className="marquee-container client-strip" id="client-strip">
      <div className="marquee-track">
        {doubled.map((client, i) => (
          <div key={`${client.id}-${i}`} className="client-strip__item">
            {client.logo ? (
              <img src={client.logo} alt={client.name} className="client-strip__logo" />
            ) : (
              <div className="client-strip__text-logo">
                <span className="client-strip__name">{client.name}</span>
                <span className="client-strip__sector">{client.sector}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
