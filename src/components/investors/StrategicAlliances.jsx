import { ALLIANCES } from '../../data/investors';
import './StrategicAlliances.css';

export default function StrategicAlliances() {
  return (
    <section className="strategic-alliances">
      <div className="container">
        <span className="eyebrow">Partner</span>
        <h2>Strategic Alliances</h2>
        <div className="strategic-alliances__grid">
          {ALLIANCES.map((alliance) => (
            <div className="alliance-card" key={alliance.name}>
              <img
                className="alliance-card__logo"
                src={alliance.logo}
                alt={`${alliance.name} logo`}
              />
              <h3>{alliance.name}</h3>
              <p>{alliance.description}</p>
              <a
                href={alliance.website}
                target="_blank"
                rel="noreferrer"
                className="alliance-card__link"
              >
                Website
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
