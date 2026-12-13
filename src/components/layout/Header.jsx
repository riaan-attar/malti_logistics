import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/icons/logo-himon.svg';
import './Header.css';

const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Solution', to: '/#solution' },
  { label: 'About us', to: '/about-us' },
  { label: 'Investor', to: '/investors' },
  { label: 'Blog', to: '/blog' },
  { label: 'Career', to: '/career' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo" onClick={() => setOpen(false)}>
          <img src={logo} alt="Himon" width={120} height={25} />
        </Link>

        <nav className={`site-header__nav ${open ? 'is-open' : ''}`}>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <NavLink to={link.to} onClick={() => setOpen(false)}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Link to="/contact" className="btn btn-primary site-header__cta">
          Contact us
        </Link>

        <button
          type="button"
          className="site-header__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
