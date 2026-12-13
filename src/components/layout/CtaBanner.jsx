import { Link } from 'react-router-dom';
import './CtaBanner.css';

export default function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="container cta-banner__inner">
        <h2>
          Ready to accelerate your supply chain with the future of
          intelligent logistics?
        </h2>
        <Link to="/contact" className="btn btn-primary">
          Request a Consultation
        </Link>
      </div>
    </section>
  );
}
