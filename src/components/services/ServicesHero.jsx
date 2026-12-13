import { Link } from 'react-router-dom';
import { SERVICES } from '../../data/services';
import serviceImgA from '../../assets/images/ON7wKwJXbMTJ8IjoUtg3eqpe8c.jpg';
import serviceImgB from '../../assets/images/P1N7KUY6NZXuvaDdHlT0sLW1Ys.jpg';
import serviceImgC from '../../assets/images/U2wE3LwKXA8vnmmPOH8wMQgdzg.jpg';
import serviceImgD from '../../assets/images/hreIC3p6eaZEL3zjWqdQz7jMU.jpg';
import serviceImgE from '../../assets/images/lcLNpP98vLZaxctOU78tpBHbiZc.jpg';
import './ServicesHero.css';

const IMAGES = [serviceImgA, serviceImgB, serviceImgC, serviceImgD, serviceImgE];

export default function ServicesHero() {
  return (
    <section className="services-hero">
      <div className="container services-hero__head">
        <span className="eyebrow">Our Services</span>
        <h1>
          Comprehensive logistics solutions engineered for global scale
        </h1>
      </div>

      <div className="container services-hero__list">
        {SERVICES.map((s, i) => (
          <div key={s.index} className="services-hero__item">
            <div className="services-hero__image">
              <img src={IMAGES[i]} alt={s.name} />
            </div>
            <div className="services-hero__content">
              <span className="services-hero__index">{s.index}</span>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
              <Link to="/services" className="services-hero__link">
                Explore {s.name} &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
