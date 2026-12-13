import heroImg from '../../assets/images/3pRSRLXrUjbmpr0OgLKMNIY.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section className="about-hero">
      <div className="container about-hero__inner">
        <span className="eyebrow">About Himon</span>
        <h1>Building the future of modern logistics.</h1>
      </div>
      <div className="about-hero__image">
        <img src={heroImg} alt="Himon logistics operations" />
      </div>
    </section>
  );
}
