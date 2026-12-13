import './Testimonial.css';

export default function Testimonial() {
  return (
    <section className="testimonial">
      <div className="container testimonial__body">
        <span className="eyebrow">Trusted by Businesses Nationwide</span>
        <p className="testimonial__quote">
          &ldquo;Himon brings together people, technology, and a performance
          driven fleet to help businesses simplify their supply chain and
          deliver with confidence.&rdquo;
        </p>
        <div className="testimonial__author">
          <span className="testimonial__name">Marcus Sterling</span>
          <span className="testimonial__role">
            Director of Supply Chain, TechLogistics Corp
          </span>
        </div>
        <div className="testimonial__stat">
          <span className="testimonial__stat-number">200+</span>
          <span className="testimonial__stat-label">
            Partners and logistics collaborators.
          </span>
        </div>
      </div>
    </section>
  );
}
