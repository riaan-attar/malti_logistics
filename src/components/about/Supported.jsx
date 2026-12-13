import { Link } from 'react-router-dom';
import supportedImg from '../../assets/images/xWpNTGRGIMCkYiAWByUGQ6m3TOM.jpg';
import './Supported.css';

export default function Supported() {
  return (
    <section className="supported">
      <div className="container supported__inner">
        <div className="supported__text">
          <h2>Supported by Strong Backers and Trusted by Leading Businesses</h2>
          <Link to="/investors" className="btn btn-outline">
            Visit Investors site
          </Link>
        </div>
        <div className="supported__image">
          <img src={supportedImg} alt="Himon backers and business partners" />
        </div>
      </div>
    </section>
  );
}
