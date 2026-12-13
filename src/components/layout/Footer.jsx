import { Link } from 'react-router-dom';
import logo from '../../assets/icons/logo-himon.svg';
import './Footer.css';

const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Solution', to: '/#solution' },
  { label: 'About us', to: '/about-us' },
  { label: 'Investor', to: '/investors' },
  { label: 'Blog', to: '/blog' },
  { label: 'Career', to: '/career' },
  { label: 'Contact us', to: '/contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

const SOCIALS = [
  { label: 'X / Twitter', href: 'https://x.com/createwithsang' },
  { label: 'YouTube', href: 'https://youtube.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <img src={logo} alt="Himon" width={120} height={25} />
          <p>
            Himon moves goods with precision, transparency and a modern,
            performance-driven fleet across cities, regions &amp; borders.
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__contact">
          <h4>Contact details</h4>
          <a href="mailto:hello@himontsp.com">hello@himontsp.com</a>
          <a href="tel:+453589432285">+4 53589 432285</a>
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noreferrer"
          >
            180 Avenue des Pins, Cité des Affaires, Genève, Switzerland
          </a>
        </div>

        <div className="site-footer__social">
          <h4>Follow us</h4>
          <ul>
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>© {CURRENT_YEAR} Himon. All rights reserved.</span>
        <div className="site-footer__legal">
          <a
            href="https://himon.framer.website/legal/term-and-service"
            target="_blank"
            rel="noreferrer"
          >
            Term &amp; Service
          </a>
          <a
            href="https://himon.framer.website/legal/privacy-policy"
            target="_blank"
            rel="noreferrer"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
