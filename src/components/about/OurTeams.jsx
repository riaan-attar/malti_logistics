import { Link } from 'react-router-dom';
import img1 from '../../assets/images/AV4b3WkpgzGvVrCqwFYAajSLuU.jpg';
import img2 from '../../assets/images/KREgozercsM1Bvs8FWLySElNk8I.jpg';
import img3 from '../../assets/images/bwKz4azuj4QmkTHquvbrlzWZ4.jpg';
import img4 from '../../assets/images/iNybHyn2ecySOW7eNCg1SPLRFw.jpg';
import img5 from '../../assets/images/l1lzojAEFA0eJEInrWBcQczCsrU.jpg';
import img6 from '../../assets/images/m5np8zCG6ujM9Gp3kopc8cCSk.jpg';
import img7 from '../../assets/images/mWV3ibH2n2V6Kre3u8eFCWdR1U.jpg';
import img8 from '../../assets/images/rAW0fhM5RsdIRQlFxyPnZs84tbk.jpg';
import './OurTeams.css';

const TEAM = [
  { name: 'Anya Sharma', title: 'Head of AI & Analytics', image: img1 },
  { name: 'Ben Carter', title: 'Director of AI Operations', image: img2 },
  { name: 'Chloe Wong', title: 'Lead IT Systems Architect', image: img3 },
  { name: 'David Rodriguez', title: 'Supply Chain Strategist', image: img4 },
  { name: 'Emily Chen', title: 'Global Freight Manager', image: img5 },
  { name: 'Samuel Jones', title: 'Customer Success Lead', image: img6 },
  { name: 'Omar Khan', title: 'Head of Business', image: img7 },
  { name: 'Isabella Rossi', title: 'Senior Product Manager', image: img8 },
];

export default function OurTeams() {
  return (
    <section className="teams">
      <div className="container">
        <span className="eyebrow">Our Teams</span>
        <div className="teams__grid">
          {TEAM.map((member) => (
            <div key={member.name} className="teams__card">
              <img className="teams__image" src={member.image} alt={member.name} />
              <h3>{member.name}</h3>
              <p>{member.title}</p>
            </div>
          ))}
        </div>
        <div className="teams__cta">
          <h2>Join us on the journey</h2>
          <p>
            Join a fast-growing team where technology meets operational.
            Build impactful solution and grow alongside the leaders of
            intelligent logistics.
          </p>
          <Link to="/career" className="btn btn-primary">
            Apply for a job
          </Link>
        </div>
      </div>
    </section>
  );
}
