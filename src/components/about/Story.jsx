import img2020 from '../../assets/images/Ih8kfGWZK2VzmGHflGn64FudWMI.jpg';
import img2021 from '../../assets/images/lcLNpP98vLZaxctOU78tpBHbiZc.jpg';
import img2022 from '../../assets/images/mXGESAXbzHpEJnchfzuKZBRRgM.jpg';
import img2023 from '../../assets/images/wR9sIpLZ3TcrKYTJHzJm1YhuN0.jpg';
import './Story.css';

const TIMELINE = [
  {
    year: '2020',
    title: 'Foundation',
    description:
      'Founded on the principles of precision and innovation, Himon emerged as a response to the evolving needs of modern commerce. What started as a strategic concept has rapidly evolved into a leading logistics force.',
    image: img2020,
  },
  {
    year: '2021',
    title: 'Expansion of Services',
    description:
      'We expanded into container transport, last mile delivery and warehouse logistics to support growing customer needs.',
    image: img2021,
  },
  {
    year: '2022',
    title: 'Technology Integration',
    description:
      'We introduced digital tracking, automated routing, data-driven planning to modernize our operations.',
    image: img2022,
  },
  {
    year: '2023',
    title: 'Becoming a Trusted Logistics Partner',
    description:
      'Today Himon supports leading brands and delivers thousands of shipments with precision and trust.',
    image: img2023,
  },
];

export default function Story() {
  return (
    <section className="story">
      <div className="container">
        <span className="eyebrow">Our Story</span>
        <h2 className="story__heading">
          Tracing our path of relentless innovation and sustainable
          expansion.
        </h2>
        <div className="story__timeline">
          {TIMELINE.map((item) => (
            <div key={item.year} className="story__item">
              <img className="story__image" src={item.image} alt={item.title} />
              <div className="story__item-text">
                <span className="story__year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
