import founderImg from '../../assets/images/u3rAQCT8X7ghPN2BytIe4QhvQLU.jpg';
import './MeetFounder.css';

const TAGLINE_ITEMS = [
  'Moving Goods',
  'Moving Industries',
  'Logistic Built on Precision',
  'Smart Routes',
];

export default function MeetFounder() {
  return (
    <section className="founder">
      <div className="founder__marquee" aria-hidden="true">
        <div className="founder__marquee-track">
          {[...TAGLINE_ITEMS, ...TAGLINE_ITEMS, ...TAGLINE_ITEMS].map((item, i) => (
            <span key={i} className="founder__marquee-item">
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="container founder__inner">
        <span className="eyebrow">Meet the founder</span>
        <div className="founder__content">
          <img className="founder__image" src={founderImg} alt="Huy Do, Founder of Himon" />
          <div className="founder__quote-block">
            <blockquote>
              &ldquo;I started Himon with a simple belief that logistics should
              empower businesses, not limit them. Every shipment deserves
              clarity, safety &amp; reliability&rdquo;
            </blockquote>
            <p className="founder__name">Huy Do, Founder Himon</p>
          </div>
        </div>
      </div>
    </section>
  );
}
