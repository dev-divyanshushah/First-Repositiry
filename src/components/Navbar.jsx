import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  GraduationCap,
  Menu,
  Users,
  Workflow,
  X,
} from 'lucide-react';
import logo from '../assets/logo.png';

const serviceLinks = [
  {
    to: '/capabilities',
    label: 'Data, analytics & technology',
    note: 'Data engineering, BI, AI & automation',
    icon: BarChart3,
  },
  {
    to: '/services/managed-operations',
    label: 'Managed offshore operations',
    note: 'Accounting, compliance, tech & care',
    icon: Workflow,
  },
  {
    to: '/services/recruitment',
    label: 'Recruitment',
    note: 'Domestic & offshore hiring under one roof',
    icon: Users,
  },
  {
    to: '/services/training',
    label: 'Training & development',
    note: 'Workforce upskilling & AI enablement',
    icon: GraduationCap,
  },
];

const navLinks = [
  { to: '/products', label: 'Products' },
  { to: '/industries', label: 'Industries' },
  { to: '/use-cases', label: 'Use cases' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24);
  const location = useLocation();
  const activeLink = ({ isActive }) => `ei8-nav-link${isActive ? ' is-active' : ''}`;
  const isService =
    location.pathname.startsWith('/capabilities') || location.pathname.startsWith('/services');

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  return (
    <header className={`ei8-header${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="ei8-nav" aria-label="Main navigation">
        <div className="ei8-nav-inner">
          <Link to="/" className="ei8-brand" onClick={() => setOpen(false)} aria-label="EI8 home">
            <img src={logo} alt="EI8" />
          </Link>

          <div className="ei8-nav-desktop">
            <NavLink to="/" end className={activeLink}>
              Home
            </NavLink>
            <div className={`ei8-nav-dropdown${isService ? ' is-active' : ''}`}>
              <button type="button" className="ei8-nav-link" aria-haspopup="true">
                Services <ChevronDown size={14} />
              </button>
              <div className="ei8-dropdown-panel">
                <div className="ei8-dropdown-intro">
                  <span>WHAT WE DO</span>
                  <strong>
                    People, process
                    <br />
                    and technology.
                  </strong>
                  <p>Integrated capabilities built to run and scale modern operations.</p>
                  <Link
                    to="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#72d6b8] hover:text-white transition"
                  >
                    Scope your needs <ArrowRight size={12} />
                  </Link>
                </div>
                <div className="ei8-dropdown-links">
                  {serviceLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink key={item.to} to={item.to} className="ei8-dropdown-item">
                        <span className="ei8-dropdown-item-icon">
                          <Icon size={16} />
                        </span>
                        <div className="ei8-dropdown-item-copy">
                          <span>{item.label}</span>
                          <small>{item.note}</small>
                        </div>
                        <ArrowRight size={15} className="ei8-dropdown-arrow" />
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            </div>
            {navLinks.map((item) => (
              <NavLink key={item.to} to={item.to} className={activeLink}>
                {item.label}
              </NavLink>
            ))}
          </div>

          <Link to="/contact" className="ei8-nav-cta">
            Let’s talk
            <ArrowRight size={14} />
          </Link>

          <button
            type="button"
            className="ei8-menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="ei8-mobile-panel">
            <p className="ei8-mobile-label">Explore EI8</p>
            <div className="ei8-mobile-links">
              <p className="ei8-mobile-group-label">Services</p>
              {serviceLinks.map((item, i) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `ei8-mobile-link${isActive ? ' is-active' : ''}`}
                >
                  <span className="ei8-mobile-number">0{i + 1}</span>
                  {item.label}
                </NavLink>
              ))}
              <div className="ei8-mobile-divider" />
              <NavLink to="/" end onClick={() => setOpen(false)} className={activeLink}>
                <span>Home</span>
              </NavLink>
              {navLinks.map((item) => (
                <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} className={activeLink}>
                  <span>{item.label}</span>
                </NavLink>
              ))}
              <NavLink to="/insights" onClick={() => setOpen(false)} className={activeLink}>
                Insights
              </NavLink>
              <NavLink to="/careers" onClick={() => setOpen(false)} className={activeLink}>
                Careers
              </NavLink>
              <Link to="/contact" onClick={() => setOpen(false)} className="ei8-mobile-cta">
                Start a conversation
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
