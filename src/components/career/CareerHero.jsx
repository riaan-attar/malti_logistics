import heroImg from '../../assets/images/MuV3Q67tD2giQUMpQxkVhGd5LM.jpg';
import './CareerHero.css';

export default function CareerHero() {
  return (
    <section className="career-hero">
      <div className="career-hero__bg">
        <img src={heroImg} alt="" aria-hidden="true" />
        <div className="career-hero__overlay" />
      </div>
      <div className="container career-hero__inner">
        <span className="eyebrow">Careers</span>
        <h1>Work That Rewards.</h1>
      </div>
    </section>
  );
}
