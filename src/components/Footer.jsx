import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071821] text-slate-300 border-t border-white/10">
      <div className="ei8-shell py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 mb-6 shadow-sm transition-transform hover:scale-[1.03]"
            >
              <img src={logo} alt="Ei8" className="h-7 w-auto" />
            </Link>
            <p className="text-sm leading-relaxed text-[#a6c0c8] max-w-sm">
              Managed offshore operations, data engineering, AI systems, recruitment, and workforce enablement — aligned
              under one accountable enterprise partner.
            </p>
            <div className="flex gap-2.5 mt-7">
              <a
                href="https://www.linkedin.com/company/ei8/home/"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-white/[0.06] border border-white/10 text-[#72d6b8] hover:bg-[#0e9f77] hover:border-[#0e9f77] hover:text-white rounded-lg transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@Ei8-Official"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-white/[0.06] border border-white/10 text-[#72d6b8] hover:bg-[#0e9f77] hover:border-[#0e9f77] hover:text-white rounded-lg transition-all duration-200"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.376.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.376-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/ei8official/"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-white/[0.06] border border-white/10 text-[#72d6b8] hover:bg-[#0e9f77] hover:border-[#0e9f77] hover:text-white rounded-lg transition-all duration-200"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/ei8_official"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-white/[0.06] border border-white/10 text-[#72d6b8] hover:bg-[#0e9f77] hover:border-[#0e9f77] hover:text-white rounded-lg transition-all duration-200"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="text-[#72d6b8] font-mono text-[11px] uppercase tracking-[0.16em] font-semibold mb-5">
              Company
            </h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="text-[#c5d7dd] hover:text-white transition">About</Link></li>
              <li><Link to="/use-cases" className="text-[#c5d7dd] hover:text-white transition">Use Cases</Link></li>
              <li><Link to="/insights" className="text-[#c5d7dd] hover:text-white transition">Insights</Link></li>
              <li><Link to="/careers" className="text-[#c5d7dd] hover:text-white transition">Careers</Link></li>
              <li><Link to="/contact" className="text-[#c5d7dd] hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-3">
            <h4 className="text-[#72d6b8] font-mono text-[11px] uppercase tracking-[0.16em] font-semibold mb-5">
              Solutions
            </h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/capabilities" className="text-[#c5d7dd] hover:text-white transition">Data, Analytics &amp; Technology</Link></li>
              <li><Link to="/services/managed-operations" className="text-[#c5d7dd] hover:text-white transition">Managed Offshore Operations</Link></li>
              <li><Link to="/services/recruitment" className="text-[#c5d7dd] hover:text-white transition">Domestic &amp; Offshore Recruitment</Link></li>
              <li><Link to="/services/training" className="text-[#c5d7dd] hover:text-white transition">Training &amp; Development</Link></li>
              <li><Link to="/industries" className="text-[#c5d7dd] hover:text-white transition">Industries</Link></li>
              <li><Link to="/products" className="text-[#c5d7dd] hover:text-white transition">Insigrow &amp; Shifts</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-[#72d6b8] font-mono text-[11px] uppercase tracking-[0.16em] font-semibold mb-5">
              Connect
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-[#72d6b8] flex-shrink-0" />
                <a href="mailto:sales@ei8.in" className="text-[#c5d7dd] hover:text-white transition">
                  sales@ei8.in
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-[#72d6b8] flex-shrink-0" />
                <span className="text-[#c5d7dd]">India</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#72d6b8] hover:text-white transition"
            >
              Request a consultation <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="pt-8 text-xs text-[#83a3ae] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p>© {year} Ei8. All rights reserved.</p>
          <p className="font-mono tracking-wider uppercase text-[11px]">
            People · Operations · Data · Intelligence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
