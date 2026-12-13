import './Solution.css';

const FEATURES = [
  {
    name: 'Data Driven Intelligence',
    description:
      'We transform raw data into actionable insights, using AI to eliminate guesswork and optimize every route for maximum efficiency.',
  },
  {
    name: 'Global Network',
    description:
      'Access a massive international infrastructure combined with deep local knowledge to navigate complex regulations.',
  },
  {
    name: 'Absolute Transparency',
    description:
      'Stay in control with real-time tracking and instant reporting, ensuring you have full visibility of your cargo at every second.',
  },
  {
    name: 'Scalable Infrastructure',
    description:
      'Whether you are a startup or an enterprise, our flexible solutions grow with your business, adapting to your changing market needs.',
  },
];

export default function Solution() {
  return (
    <section className="solution" id="solution">
      <div className="container solution__head">
        <span className="eyebrow">Our Solution</span>
        <h2>
          Driving the next generation of logistics through unparalleled
          intelligence and operational excellence.
        </h2>
      </div>

      <div className="container solution__grid">
        {FEATURES.map((f) => (
          <div key={f.name} className="solution__card">
            <h3>{f.name}</h3>
            <p>{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
