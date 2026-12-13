import missionImg from '../../assets/images/1UVKL9Mm6UmYnQI9ayGI8zQU8I.jpg';
import accentImg from '../../assets/images/0u2qGmN0ak9xaE3nlX3SoQG6Q.jpg';
import './OurMission.css';

export default function OurMission() {
  return (
    <section className="mission">
      <div className="container mission__inner">
        <div className="mission__text">
          <span className="eyebrow">Our Mission</span>
          <h2>
            We are redefining how goods move with technology, transparency
            and a commitment to dependable transportation.
          </h2>
          <p>
            Himon exists to make logistics simpler, faster and more
            predictable for every business. By combining a modern fleet,
            real-time tracking and data-driven operations, we help companies
            move goods with confidence across cities, regions &amp; borders.
          </p>
        </div>
        <div className="mission__images">
          <img className="mission__image-main" src={missionImg} alt="Himon fleet on the move" />
          <img className="mission__image-accent" src={accentImg} alt="Himon logistics operations detail" />
        </div>
      </div>
    </section>
  );
}
