import './Recognition.css';

const STATS = [
  {
    value: '10%',
    label: 'On-time delivery rate across thousands of shipments every year.',
  },
  {
    value: '1100+',
    label: 'Shipments completed for manufacturers, retailers and distributors.',
  },
  {
    value: '200+',
    label: 'Business clients trusting Himon for consistent logistics performance.',
  },
  {
    value: '50+',
    label: 'Daily truck movements across ports, depots, warehouses and distribution centers.',
  },
  {
    value: '0+',
    label:
      'Industries served including retail, food service, construction and export operations.',
  },
];

export default function Recognition() {
  return (
    <section className="recognition">
      <div className="container">
        <span className="eyebrow">Recognition &amp; Impact</span>
        <h2>Recognition and Impact</h2>
        <div className="recognition__stats">
          {STATS.map((s) => (
            <div key={s.label} className="recognition__stat">
              <strong>{s.value}</strong>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
