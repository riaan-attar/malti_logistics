import { INVESTORS } from '../../data/investors';
import './InvestorRelations.css';

export default function InvestorRelations() {
  return (
    <section className="investor-relations">
      <div className="container">
        <span className="eyebrow">Investors</span>
        <h2>Investor Relations</h2>
        <div className="investor-relations__grid">
          {INVESTORS.map((investor) => (
            <div className="investor-card" key={investor.name}>
              <img
                className="investor-card__logo"
                src={investor.logo}
                alt={`${investor.name} logo`}
              />
              <h3>{investor.name}</h3>
              <p>{investor.description}</p>
              <a
                href={investor.website}
                target="_blank"
                rel="noreferrer"
                className="investor-card__link"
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
