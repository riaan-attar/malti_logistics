import { useState } from 'react';
import contactImg from '../../assets/images/MuV3Q67tD2giQUMpQxkVhGd5LM.jpg';
import './ContactHero.css';

const LOCATIONS = ['Amsterdam', 'Barcelona'];

export default function ContactHero() {
  const [activeLocation, setActiveLocation] = useState(LOCATIONS[0]);

  return (
    <section className="contact-hero">
      <div className="container contact-hero__inner">
        <div className="contact-hero__image">
          <img src={contactImg} alt="Himon team contact" />
        </div>

        <div className="contact-hero__content">
          <span className="eyebrow">Get In Touch</span>
          <h1>Talk With Us</h1>

          <div className="contact-hero__locations">
            {LOCATIONS.map((loc) => (
              <button
                key={loc}
                type="button"
                className={
                  loc === activeLocation
                    ? 'contact-hero__location contact-hero__location--active'
                    : 'contact-hero__location'
                }
                onClick={() => setActiveLocation(loc)}
              >
                {loc}
              </button>
            ))}
          </div>

          <div className="contact-hero__details">
            <h2>Contact details</h2>

            <div className="contact-hero__item">
              <span className="contact-hero__label">Email & Support</span>
              <a href="mailto:hello@himontsp.com">hello@himontsp.com</a>
            </div>

            <div className="contact-hero__item">
              <span className="contact-hero__label">Phone</span>
              <a href="tel:+453589432285">+4 53589 432285</a>
            </div>

            <div className="contact-hero__item">
              <span className="contact-hero__label">Address</span>
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noreferrer"
              >
                180 Avenue des Pins, Cité des Affaires, Genève, Switzerland
              </a>
            </div>
          </div>

          <a href="#contact-form" className="btn btn-primary">
            Contact with us
          </a>
        </div>
      </div>
    </section>
  );
}
