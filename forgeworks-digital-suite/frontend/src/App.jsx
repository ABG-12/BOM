import React from 'react';
import { Routes, Route, Link, Navigate, useNavigate, useLocation, useParams } from 'react-router-dom';
import api from './api';

/* ═══════════════════════════════════════════
   HOOKS
   ═══════════════════════════════════════════ */

function useSiteData() {
  const [data, setData] = React.useState({ settings: null, courses: [], services: [], gallery: [], testimonials: [], banners: [], certifications: [], loading: true });
  React.useEffect(() => {
    Promise.all([
      api.get('/public/settings'),
      api.get('/public/courses'),
      api.get('/public/services'),
      api.get('/public/gallery'),
      api.get('/public/testimonials'),
      api.get('/public/banners'),
      api.get('/public/certifications')
    ]).then(([settings, courses, services, gallery, testimonials, banners, certifications]) => {
      setData({
        settings: settings.data,
        courses: courses.data,
        services: services.data,
        gallery: gallery.data,
        testimonials: testimonials.data,
        banners: banners.data,
        certifications: certifications.data,
        loading: false,
      });
    }).catch(() => { setData(d => ({ ...d, loading: false })); });
  }, []);
  return data;
}

function useToast() {
  const [toast, setToast] = React.useState(null);
  const show = React.useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);
  return { toast, show };
}

/* ═══════════════════════════════════════════
   TOAST COMPONENT
   ═══════════════════════════════════════════ */

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className={`toast ${toast.type}`}>
      <span className="toast-icon">{toast.type === 'success' ? '✓' : '✕'}</span>
      <span>{toast.message}</span>
    </div>
  );
}

/* ── Parse course description points ── */
function parsePoints(desc) {
  if (!desc) return [];
  try {
    const parsed = JSON.parse(desc);
    if (Array.isArray(parsed)) return parsed.filter(p => p && p.trim());
  } catch { /* not JSON */ }
  return [desc];
}

/* ═══════════════════════════════════════════
   SVG ICONS
   ═══════════════════════════════════════════ */

const I = {
  grid: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>
    </svg>
  ),
  settings: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  briefcase: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  ),
  bookOpen: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  ),
  image: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
    </svg>
  ),
  messageCircle: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>
    </svg>
  ),
  mail: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  ),
  logOut: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  ),
  pencil: (s = 16) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>
    </svg>
  ),
  trash: (s = 16) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
    </svg>
  ),
  plus: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14"/><path d="M12 5v14"/>
    </svg>
  ),
  x: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  ),
  menu: (s = 20) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  ),
  building: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>
    </svg>
  ),
  phone: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  type: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>
    </svg>
  ),
  info: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
    </svg>
  ),
  alertTriangle: (s = 24) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>
    </svg>
  ),
  inbox: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
    </svg>
  ),
  bolt: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  anchor: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>
    </svg>
  ),
  arrowRight: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
    </svg>
  ),
  home: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  eye: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  eyeOff: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/>
    </svg>
  ),
  mapPin: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  clock: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  globe: (s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  chevronLeft: (s = 24) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  ),
  chevronRight: (s = 24) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  ),
};

/* ═══════════════════════════════════════════
   HERO BANNER SLIDES DATA
   ═══════════════════════════════════════════ */

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=1920&q=80',
    tag: 'Offshore Marine Excellence',
    title: 'Trusted Offshore & Marine Solutions',
    subtitle: 'Over 16 years of expertise in vessel management, marine logistics, and offshore engineering across Southeast Asia.',
    cta: { label: 'Our Services', to: '/services' },
    cta2: { label: 'Contact Us', to: '/contact' },
  },
  {
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80',
    tag: 'Industrial Training Programs',
    title: 'Build Skills That Power Industry',
    subtitle: 'Certified welding, rigging, scaffolding and safety courses designed for the offshore and marine workforce.',
    cta: { label: 'Explore Courses', to: '/courses' },
    cta2: { label: 'Request Quote', to: '/contact' },
  },
  {
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1920&q=80',
    tag: 'Engineering Services',
    title: 'Quality Engineering & Fabrication',
    subtitle: 'Structural steel, piping fabrication, and precision machining delivered on time and to specification.',
    cta: { label: 'View Gallery', to: '/gallery' },
    cta2: { label: 'Learn More', to: '/services' },
  },
  {
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1920&q=80',
    tag: 'Client Satisfaction Guaranteed',
    title: '5000+ Professionals Trained & Certified',
    subtitle: 'Our commitment to safety, quality, and excellence has earned us the trust of leading maritime companies.',
    cta: { label: 'Testimonials', to: '/testimonials' },
    cta2: { label: 'Get Started', to: '/contact' },
  },
];

const BRAND = 'BRIGHT OFFSHORE & MARINE PTE LTD';
const BRAND_SHORT = 'Bright Offshore';

/* ═══════════════════════════════════════════
   SCROLL-TO-TOP on route change
   ═══════════════════════════════════════════ */

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/* ═══════════════════════════════════════════
   PUBLIC SITE – NAVBAR
   ═══════════════════════════════════════════ */

function Navbar({ settings }) {
  const [open, setOpen] = React.useState(false);
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'nav-active' : '';

  // Close mobile nav on route change
  React.useEffect(() => { setOpen(false); }, [location.pathname]);

  const show = settings || {};

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand"><img src="/logo_bom02.png" alt="BOM" className="brand-logo" /><span className="brand-text"><span>Bright Offshore &amp; Marine</span><span>PTE LTD</span></span></Link>
        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? I.x(24) : I.menu(24)}
        </button>
        <nav className={open ? 'open' : ''}>
          <Link to="/" className={isActive('/')} onClick={() => setOpen(false)}>Home</Link>
          {show.showServices !== false && <Link to="/services" className={isActive('/services')} onClick={() => setOpen(false)}>Services</Link>}
          {show.showCourses !== false && <Link to="/courses" className={isActive('/courses')} onClick={() => setOpen(false)}>Courses</Link>}
          {show.showGallery !== false && <Link to="/gallery" className={isActive('/gallery')} onClick={() => setOpen(false)}>Gallery</Link>}
          <Link to="/certifications" className={isActive('/certifications')} onClick={() => setOpen(false)}>Certifications</Link>
          {show.showTestimonials !== false && <Link to="/testimonials" className={isActive('/testimonials')} onClick={() => setOpen(false)}>Testimonials</Link>}
          <Link to="/contact" className={isActive('/contact')} onClick={() => setOpen(false)}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════
   PUBLIC – ENHANCED FOOTER
   ═══════════════════════════════════════════ */

function Footer({ settings }) {
  const s = settings || {};
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Column 1 — Brand */}
        <div className="footer-col">
          <div className="footer-brand">
            <img src="/logo_bom02.png" alt="BOM" className="footer-logo" />
            <strong>{s.brandName || BRAND}</strong>
          </div>
          <p className="footer-tagline">{s.tagline || 'Offshore Marine Services, Training & Engineering'}</p>
        </div>

        {/* Column 2 — Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            {s.showServices !== false && <li><Link to="/services">Services</Link></li>}
            {s.showCourses !== false && <li><Link to="/courses">Courses</Link></li>}
            {s.showGallery !== false && <li><Link to="/gallery">Gallery</Link></li>}
            <li><Link to="/certifications">Certifications</Link></li>
            {s.showTestimonials !== false && <li><Link to="/testimonials">Testimonials</Link></li>}
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 3 — Contact Info */}
        <div className="footer-col">
          <h4>Contact Info</h4>
          <ul className="footer-contact">
            {s.address && (
              <li>
                <span className="footer-icon">{I.mapPin(16)}</span>
                <span>{s.address}</span>
              </li>
            )}
            {s.phone && (
              <li>
                <span className="footer-icon">{I.phone(16)}</span>
                <span>{s.phone}</span>
              </li>
            )}
            {s.email && (
              <li>
                <span className="footer-icon">{I.mail(16)}</span>
                <span>{s.email}</span>
              </li>
            )}
          </ul>
        </div>

        {/* Column 4 — Business Hours */}
        <div className="footer-col">
          <h4>Business Hours</h4>
          <ul className="footer-contact">
            <li>
              <span className="footer-icon">{I.clock(16)}</span>
              <span>Mon - Fri: 8:00 AM - 6:00 PM</span>
            </li>
            <li>
              <span className="footer-icon">{I.clock(16)}</span>
              <span>Sat: 9:00 AM - 1:00 PM</span>
            </li>
            <li>
              <span className="footer-icon">{I.clock(16)}</span>
              <span>Sun: Closed</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} {s.brandName || BRAND}. All rights reserved.</p>
          <div className="footer-bottom-right">
            <span>{I.globe(14)} Singapore-based offshore &amp; marine solutions</span>
            <Link to="/admin" className="footer-admin-link">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════
   PUBLIC – PAGE HEADER (shared)
   ═══════════════════════════════════════════ */

function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="page-header">
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {subtitle && <p className="page-header-sub">{subtitle}</p>}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PUBLIC SITE – HOME PAGE
   ═══════════════════════════════════════════ */

function HomePage() {
  const { settings, courses, services, gallery, testimonials, banners, certifications, loading } = useSiteData();
  const s = settings || {};

  /* ── Hero slides from API, fallback to hardcoded ── */
  const heroSlides = banners.length > 0
    ? banners.map(b => ({
        image: b.imageUrl,
        tag: b.tag,
        title: b.title,
        subtitle: b.subtitle,
        cta: { label: b.ctaLabel || 'Learn More', to: b.ctaLink || '#services' },
        cta2: { label: b.cta2Label || 'Contact Us', to: b.cta2Link || '#contact' },
      }))
    : HERO_SLIDES;

  /* ── Hero Banner Carousel State ── */
  const [slideIdx, setSlideIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const slideCount = heroSlides.length;

  const goTo = React.useCallback((i) => setSlideIdx((i + slideCount) % slideCount), [slideCount]);
  const next = React.useCallback(() => goTo(slideIdx + 1), [slideIdx, goTo]);
  const prev = React.useCallback(() => goTo(slideIdx - 1), [slideIdx, goTo]);

  React.useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, paused]);

  // Reset slide index if slides change
  React.useEffect(() => { setSlideIdx(0); }, [heroSlides.length]);

  const slide = heroSlides[slideIdx] || heroSlides[0];

  if (loading) return <div className="page-loader"><div className="loader-spinner"></div></div>;

  return (
    <>
      <Navbar settings={settings} />

      {/* Hero Banner Carousel */}
      <section
        className="hero-banner"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Background images – all rendered, only active one visible */}
        {heroSlides.map((sl, i) => (
          <div key={i} className={`hero-banner-bg${i === slideIdx ? ' active' : ''}`}>
            <img src={sl.image} alt="" />
          </div>
        ))}
        <div className="hero-banner-overlay" />

        <div className="container hero-banner-content">
          <span className="hero-banner-tag">{slide.tag}</span>
          <h1 className="hero-banner-title">{slide.title}</h1>
          <p className="hero-banner-subtitle">{slide.subtitle}</p>
          <div className="hero-banner-actions">
            <Link to={slide.cta.to} className="btn btn-primary btn-lg">{slide.cta.label}</Link>
            <Link to={slide.cta2.to} className="btn btn-banner-secondary btn-lg">{slide.cta2.label}</Link>
          </div>
        </div>

        {/* Dots */}
        <div className="hero-banner-dots">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              className={`hero-banner-dot${i === slideIdx ? ' active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Stats bar – below hero */}
      <div className="hero-stats-bar">
        <div className="container hero-stats-bar-inner">
          <div><strong>{s.stat1Value || '16+'}</strong><span>{s.stat1Label || 'Years Experience'}</span></div>
          <div><strong>{s.stat2Value || '5,000+'}</strong><span>{s.stat2Label || 'Professionals Trained'}</span></div>
          <div><strong>{s.stat3Value || '98%'}</strong><span>{s.stat3Label || 'Client Satisfaction'}</span></div>
          <div><strong>{s.stat4Value || '200+'}</strong><span>{s.stat4Label || 'Projects Delivered'}</span></div>
        </div>
      </div>

      {/* About */}
      {s.showAbout !== false && (
        <section className="section">
          <div className="container about-card">
            <div className="about-top">
              <div>
                <p className="eyebrow">ABOUT US</p>
                <h2>{s.aboutTitle || "Singapore\u2019s Trusted Offshore & Marine Partner"}</h2>
              </div>
              <p>{s.aboutText || 'Bright Offshore & Marine Pte Ltd (BOM) is a Singapore-based company with over 16 years of proven expertise in offshore marine services, welding qualifications, industrial training, and engineering solutions. We serve leading shipyards, offshore platforms, and industrial facilities across Southeast Asia. Our comprehensive capabilities span WPS/PQR development, welder qualification testing, NDT services, and certified training programs — all backed by bizSAFE Star, ISO 9001:2015, and multiple classification society approvals including ABS, DNV, LR, and NK. We are committed to delivering quality workmanship with an uncompromising focus on safety, compliance, and workforce development.'}</p>
            </div>

            <div className="spec-divider">
              <p className="eyebrow">SPECIALIZING IN</p>
            </div>

            <div className="grid spec-grid">
              <div className="spec-card">
                <div className="spec-icon">{I.bookOpen(20)}</div>
                <h4>Welding Qualifications</h4>
                <p>WPS / PQR &amp; Welders Qualifications with full documentation</p>
              </div>
              <div className="spec-card">
                <div className="spec-icon">{I.settings(20)}</div>
                <h4>Materials Expertise</h4>
                <p>CS, SS, Duplex SS, Super Duplex SS, Titanium, Inconel, Aluminium &amp; CuNi</p>
              </div>
              <div className="spec-card">
                <div className="spec-icon">{I.bolt(20)}</div>
                <h4>Welding Processes</h4>
                <p>GTAW (TIG), SMAW, FCAW (MIG), SAW &amp; GMAW</p>
              </div>
              <div className="spec-card">
                <div className="spec-icon">{I.grid(20)}</div>
                <h4>Positions &amp; Joints</h4>
                <p>1G–6GR, T-K-Y Joints, Butt, Fillet, Overlay &amp; Buttering</p>
              </div>
              <div className="spec-card">
                <div className="spec-icon">{I.globe(20)}</div>
                <h4>Classification Societies</h4>
                <p>DNV, ABS, NK, LR, RINA &amp; BV class approvals</p>
              </div>
              <div className="spec-card">
                <div className="spec-icon">{I.anchor(20)}</div>
                <h4>Industry Standards</h4>
                <p>AWS D1.x, ASME IX / B31.x, EN ISO 15614 / 9606-1</p>
              </div>
              <div className="spec-card">
                <div className="spec-icon">{I.eye(20)}</div>
                <h4>Testing &amp; QA/QC</h4>
                <p>Hydro Testing, QA/QC Documentation &amp; compliance</p>
              </div>
              <div className="spec-card">
                <div className="spec-icon">{I.briefcase(20)}</div>
                <h4>Training Programs</h4>
                <p>Low Levy Welding Training &amp; Test — Marine, Construction &amp; Manufacturing</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services Preview */}
      {s.showServices !== false && services.length > 0 && (
        <section className="section alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">SERVICES</p>
              <h2>Engineering &amp; workforce services</h2>
            </div>
            <div className="grid cards-3">
              {services.slice(0, 3).map(item => (
                <article className="card" key={item.id}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            {services.length > 3 && (
              <div className="section-cta">
                <Link to="/services" className="btn btn-outline">Explore All Services {I.arrowRight(16)}</Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Courses Preview */}
      {s.showCourses !== false && courses.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">COURSES</p>
              <h2>Popular training programs</h2>
            </div>
            <div className="grid cards-3">
              {courses.slice(0, 3).map(item => (
                <Link to={`/courses/${item.id}`} className="card card-link" key={item.id}>
                  <span className="pill">{item.code}</span>
                  <h3>{item.title}</h3>
                  <ul className="card-points">
                    {parsePoints(item.description).slice(0, 2).map((pt, i) => <li key={i}>{pt}</li>)}
                  </ul>
                  <div className="meta"><strong>{item.duration}</strong><span>{item.level}</span></div>
                </Link>
              ))}
            </div>
            <div className="section-cta">
              <Link to="/courses" className="btn btn-outline">Explore More Courses {I.arrowRight(16)}</Link>
            </div>
          </div>
        </section>
      )}

      {/* Gallery Preview */}
      {s.showGallery !== false && gallery.length > 0 && (
        <section className="section alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">GALLERY</p>
              <h2>Training floor &amp; project snapshots</h2>
            </div>
            <div className="grid gallery-grid">
              {gallery.slice(0, 3).map(item => (
                <figure className="gallery-item" key={item.id}>
                  <img src={item.imageUrl || 'https://placehold.co/600x420?text=Industrial+Image'} alt={item.title} loading="lazy" />
                  <figcaption>
                    <strong>{item.title}</strong>
                    {item.category && <span className="gallery-cat-badge">{item.category}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="section-cta">
              <Link to="/gallery" className="btn btn-outline">View More Pictures {I.arrowRight(16)}</Link>
            </div>
          </div>
        </section>
      )}

      {/* Certifications & Accreditations */}
      {certifications.filter(c => c.type === 'COMPANY').length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">CERTIFICATIONS &amp; ACCREDITATIONS</p>
              <h2>Industry-recognized standards we uphold</h2>
            </div>
            <div className="grid cert-grid">
              {certifications.filter(c => c.type === 'COMPANY').slice(0, 3).map(cert => (
                <div className="cert-card" key={cert.id}>
                  <div className="cert-card-img">
                    <img src={cert.imageUrl || 'https://placehold.co/400x300?text=Certificate'} alt={cert.name} loading="lazy" />
                  </div>
                  <div className="cert-card-body">
                    <h4>{cert.name}</h4>
                    <p>{cert.description}</p>
                    {cert.issuingBody && <span className="cert-issuer">{cert.issuingBody}</span>}
                  </div>
                </div>
              ))}
            </div>
            <div className="section-cta">
              <Link to="/certifications" className="btn btn-outline">View More {I.arrowRight(16)}</Link>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Preview */}
      {s.showTestimonials !== false && testimonials.length > 0 && (
        <section className="section alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">TESTIMONIALS</p>
              <h2>What our clients say</h2>
            </div>
            <div className="grid cards-3">
              {testimonials.slice(0, 3).map(item => (
                <article className="card quote" key={item.id}>
                  <p>"{item.quote}"</p>
                  <strong>{item.name}</strong>
                  <span>{item.company}</span>
                </article>
              ))}
            </div>
            {testimonials.length > 3 && (
              <div className="section-cta">
                <Link to="/testimonials" className="btn btn-outline">Read More Testimonials {I.arrowRight(16)}</Link>
              </div>
            )}
          </div>
        </section>
      )}

      <Footer settings={settings} />
    </>
  );
}

/* ═══════════════════════════════════════════
   PUBLIC – SERVICES PAGE
   ═══════════════════════════════════════════ */

function ServicesPage() {
  const { settings, services, loading } = useSiteData();
  if (loading) return <div className="page-loader"><div className="loader-spinner"></div></div>;
  return (
    <>
      <Navbar settings={settings} />
      <PageHeader eyebrow="SERVICES" title="Our Services" subtitle="Comprehensive engineering & workforce solutions for the offshore and marine industry." />
      <section className="section">
        <div className="container">
          <div className="grid cards-3">
            {services.map(item => (
              <article className="card" key={item.id}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          {services.length === 0 && <p className="empty-msg">No services listed yet.</p>}
        </div>
      </section>
      <Footer settings={settings} />
    </>
  );
}

/* ═══════════════════════════════════════════
   PUBLIC – COURSES PAGE
   ═══════════════════════════════════════════ */

function CoursesPage() {
  const { settings, courses, loading } = useSiteData();
  if (loading) return <div className="page-loader"><div className="loader-spinner"></div></div>;
  return (
    <>
      <Navbar settings={settings} />
      <PageHeader eyebrow="COURSES" title="All Training Programs" subtitle="Browse our complete catalogue of offshore, welding and industrial training courses." />
      <section className="section">
        <div className="container">
          <div className="grid cards-3">
            {courses.map(item => (
              <Link to={`/courses/${item.id}`} className="card card-link" key={item.id}>
                <span className="pill">{item.code}</span>
                <h3>{item.title}</h3>
                <ul className="card-points">
                  {parsePoints(item.description).slice(0, 2).map((pt, i) => <li key={i}>{pt}</li>)}
                </ul>
                <div className="meta"><strong>{item.duration}</strong><span>{item.level}</span></div>
                <span className="card-view-more">View Details {I.arrowRight(14)}</span>
              </Link>
            ))}
          </div>
          {courses.length === 0 && <p className="empty-msg">No courses listed yet.</p>}
        </div>
      </section>
      <Footer settings={settings} />
    </>
  );
}

/* ═══════════════════════════════════════════
   PUBLIC – COURSE DETAIL PAGE
   ═══════════════════════════════════════════ */

function CourseDetailPage() {
  const { id } = useParams();
  const { settings } = useSiteData();
  const [course, setCourse] = React.useState(null);
  const [images, setImages] = React.useState([]);
  const [certs, setCerts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    Promise.all([
      api.get(`/public/courses/${id}`),
      api.get(`/public/gallery/course/${id}`),
      api.get(`/public/certifications/course/${id}`)
    ]).then(([courseRes, galleryRes, certsRes]) => {
      setCourse(courseRes.data);
      setImages(galleryRes.data);
      setCerts(certsRes.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="center-shell"><p>Loading...</p></div>;
  if (!course) return (
    <>
      <Navbar settings={settings} />
      <div className="center-shell"><p>Course not found.</p></div>
      <Footer settings={settings} />
    </>
  );

  return (
    <>
      <Navbar settings={settings} />
      <PageHeader eyebrow={course.code} title={course.title} />

      <section className="section">
        <div className="container">
          {/* Course Info */}
          <div className="course-detail-grid">
            <div className="course-detail-main">
              <div className="course-detail-card">
                <h3>Course Overview</h3>
                <ul className="course-points">
                  {parsePoints(course.description).map((pt, i) => <li key={i}>{pt}</li>)}
                </ul>
                <div className="course-meta-grid">
                  <div className="course-meta-item">
                    <span className="course-meta-icon">{I.clock(20)}</span>
                    <div>
                      <strong>Duration</strong>
                      <p>{course.duration}</p>
                    </div>
                  </div>
                  <div className="course-meta-item">
                    <span className="course-meta-icon">{I.bolt(20)}</span>
                    <div>
                      <strong>Level</strong>
                      <p>{course.level}</p>
                    </div>
                  </div>
                  <div className="course-meta-item">
                    <span className="course-meta-icon">{I.bookOpen(20)}</span>
                    <div>
                      <strong>Code</strong>
                      <p>{course.code}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Course Gallery */}
              {images.length > 0 && (
                <div className="course-detail-card">
                  <h3>Training Images</h3>
                  <div className="grid course-images-grid">
                    {images.map(img => (
                      <figure className="gallery-item" key={img.id}>
                        <img src={img.imageUrl || 'https://placehold.co/600x420?text=Training'} alt={img.title} loading="lazy" />
                        <figcaption><strong>{img.title}</strong></figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar — Certifications */}
            <aside className="course-detail-sidebar">
              <div className="course-detail-card">
                <h3>Certifications &amp; Accreditations</h3>
                {certs.length > 0 ? (
                  <div className="course-certs-list">
                    {certs.map(cert => (
                      <div className="course-cert-item" key={cert.id}>
                        <img src={cert.imageUrl || 'https://placehold.co/80x60?text=Cert'} alt={cert.name} className="course-cert-thumb" />
                        <div>
                          <strong>{cert.name}</strong>
                          <p>{cert.description}</p>
                          {cert.issuingBody && <span className="cert-issuer">{cert.issuingBody}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="empty-msg">No specific certifications listed for this course.</p>
                )}
              </div>
              <div className="course-detail-card">
                <h3>Interested?</h3>
                <p>Contact us to enroll in this course or request more information.</p>
                <Link to="/contact" className="btn btn-primary btn-block">Enquire Now</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer settings={settings} />
    </>
  );
}

/* ═══════════════════════════════════════════
   PUBLIC – GALLERY PAGE
   ═══════════════════════════════════════════ */

function GalleryPage() {
  const { settings, gallery, loading } = useSiteData();
  const [activeFilter, setActiveFilter] = React.useState('All');
  const [lightbox, setLightbox] = React.useState(null);

  const categories = React.useMemo(() => {
    const cats = [...new Set(gallery.map(g => g.category).filter(Boolean))];
    return ['All', ...cats];
  }, [gallery]);

  const filtered = activeFilter === 'All' ? gallery : gallery.filter(g => g.category === activeFilter);

  const openLightbox = (item) => setLightbox(item);
  const closeLightbox = () => setLightbox(null);

  if (loading) return <div className="page-loader"><div className="loader-spinner"></div></div>;

  return (
    <>
      <Navbar settings={settings} />
      <PageHeader eyebrow="GALLERY" title="Photo Gallery" subtitle="Training floor snapshots, project images and facility tours." />
      <section className="section">
        <div className="container">
          {/* Category Filter Tabs */}
          <div className="gallery-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`gallery-filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
                {cat !== 'All' && <span className="filter-count">{gallery.filter(g => g.category === cat).length}</span>}
              </button>
            ))}
          </div>

          <div className="grid gallery-grid">
            {filtered.map(item => (
              <figure className="gallery-item" key={item.id} onClick={() => openLightbox(item)} role="button" tabIndex={0}>
                <img src={item.imageUrl || 'https://placehold.co/600x420?text=Industrial+Image'} alt={item.title} loading="lazy" />
                <figcaption>
                  <strong>{item.title}</strong>
                  {item.description && <p>{item.description}</p>}
                  {item.category && <span className="gallery-cat-badge">{item.category}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
          {filtered.length === 0 && <p className="empty-msg">No images in this category yet.</p>}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>{I.x(24)}</button>
            <img src={lightbox.imageUrl} alt={lightbox.title} />
            <div className="lightbox-caption">
              <h3>{lightbox.title}</h3>
              {lightbox.description && <p>{lightbox.description}</p>}
              {lightbox.category && <span className="gallery-cat-badge">{lightbox.category}</span>}
            </div>
          </div>
        </div>
      )}

      <Footer settings={settings} />
    </>
  );
}

/* ═══════════════════════════════════════════
   PUBLIC – TESTIMONIALS PAGE
   ═══════════════════════════════════════════ */

function TestimonialsPage() {
  const { settings, testimonials, loading } = useSiteData();
  if (loading) return <div className="page-loader"><div className="loader-spinner"></div></div>;
  return (
    <>
      <Navbar settings={settings} />
      <PageHeader eyebrow="TESTIMONIALS" title="Client Testimonials" subtitle="Hear from our valued clients and training participants." />
      <section className="section">
        <div className="container">
          <div className="grid cards-3">
            {testimonials.map(item => (
              <article className="card quote" key={item.id}>
                <p>"{item.quote}"</p>
                <strong>{item.name}</strong>
                <span>{item.company}</span>
              </article>
            ))}
          </div>
          {testimonials.length === 0 && <p className="empty-msg">No testimonials yet.</p>}
        </div>
      </section>
      <Footer settings={settings} />
    </>
  );
}

/* ═══════════════════════════════════════════
   PUBLIC – CERTIFICATIONS PAGE
   ═══════════════════════════════════════════ */

function CertificationsPage() {
  const { settings, certifications, loading } = useSiteData();
  if (loading) return <div className="page-loader"><div className="loader-spinner"></div></div>;
  const companyCerts = certifications.filter(c => c.type === 'COMPANY');
  return (
    <>
      <Navbar settings={settings} />
      <PageHeader eyebrow="CERTIFICATIONS" title="Certifications & Accreditations" subtitle="Industry-recognized standards and qualifications we uphold." />
      <section className="section">
        <div className="container">
          <div className="grid cert-grid">
            {companyCerts.map(cert => (
              <div className="cert-card" key={cert.id}>
                <div className="cert-card-img">
                  <img src={cert.imageUrl || 'https://placehold.co/400x300?text=Certificate'} alt={cert.name} loading="lazy" />
                </div>
                <div className="cert-card-body">
                  <h4>{cert.name}</h4>
                  <p>{cert.description}</p>
                  {cert.issuingBody && <span className="cert-issuer">{cert.issuingBody}</span>}
                </div>
              </div>
            ))}
          </div>
          {companyCerts.length === 0 && <p className="empty-msg">No certifications listed yet.</p>}
        </div>
      </section>
      <Footer settings={settings} />
    </>
  );
}

/* ═══════════════════════════════════════════
   PUBLIC – CONTACT PAGE
   ═══════════════════════════════════════════ */

function ContactPage() {
  const { settings, loading } = useSiteData();
  const [form, setForm] = React.useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = React.useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/public/contact', form);
      setStatus('Your message was sent successfully.');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      setStatus('Unable to send now. Please try again later.');
    }
  };

  const s = settings || {};
  const mapAddress = s.address || 'Singapore';
  const mapQuery = encodeURIComponent(mapAddress);

  if (loading) return <div className="page-loader"><div className="loader-spinner"></div></div>;

  return (
    <>
      <Navbar settings={settings} />
      <PageHeader eyebrow="CONTACT" title="Get In Touch" subtitle="Have a question or want a quote? Reach out and we'll get back to you." />
      <section className="section contact-section">
        <div className="container contact-grid">
          <div>
            <h2>Let's build your next training or service engagement</h2>
            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-info-icon">{I.phone(20)}</span>
                <div>
                  <strong>Phone</strong>
                  <p>{s.phone || '+65 6000 0000'}</p>
                </div>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-icon">{I.mail(20)}</span>
                <div>
                  <strong>Email</strong>
                  <p>{s.email || 'hello@brightoffshore.sg'}</p>
                </div>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-icon">{I.mapPin(20)}</span>
                <div>
                  <strong>Address</strong>
                  <p>{s.address || 'Singapore'}</p>
                </div>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-icon">{I.clock(20)}</span>
                <div>
                  <strong>Business Hours</strong>
                  <p>Mon - Fri: 8:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <input placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <textarea rows="5" placeholder="How can we help you?" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
            <button className="btn btn-primary" type="submit">Send Enquiry</button>
            {status ? <p className="form-status">{status}</p> : null}
          </form>
        </div>
      </section>

      {/* Map Section — updates automatically when address changes in admin */}
      <section className="section map-section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">OUR LOCATION</p>
            <h2>Find Us Here</h2>
          </div>
          <div className="map-wrapper">
            <iframe
              title="Office Location"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-address-bar">
              <span className="map-address-icon">{I.mapPin(18)}</span>
              <span>{mapAddress}</span>
            </div>
          </div>
        </div>
      </section>

      <Footer settings={settings} />
    </>
  );
}

/* ═══════════════════════════════════════════
   ADMIN – LOGIN
   ═══════════════════════════════════════════ */

function AdminLogin() {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', { username, password });
      localStorage.setItem('fw_token', res.data.token);
      navigate('/admin/dashboard');
    } catch {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="center-shell">
      <div className="login-card">
        <div className="login-brand">
          <img src="/logo_bom02.png" alt="BOM" className="login-logo" />
          <span>{BRAND_SHORT}</span>
        </div>
        <h1>Welcome back</h1>
        <p className="login-sub">Sign in to manage your website content</p>
        <form onSubmit={login}>
          <div className="form-group">
            <label>Username</label>
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter username" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" required />
          </div>
          <button className="btn btn-primary btn-block" type="submit">Sign In</button>
          {error ? <p className="error">{error}</p> : null}
        </form>
        <Link to="/" className="back-link">&larr; Back to website</Link>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ADMIN – PROTECTED ROUTE
   ═══════════════════════════════════════════ */

function Protected({ children }) {
  const token = localStorage.getItem('fw_token');
  return token ? children : <Navigate to="/admin" replace />;
}

/* ═══════════════════════════════════════════
   ADMIN – CONFIRM DIALOG
   ═══════════════════════════════════════════ */

function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className="confirm-overlay" onClick={onCancel}>
      <div className="confirm-dialog" onClick={e => e.stopPropagation()}>
        <div className="confirm-icon">{I.alertTriangle(24)}</div>
        <h3>Are you sure?</h3>
        <p>{message}</p>
        <div className="form-actions">
          <button className="btn btn-secondary btn-sm" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger btn-sm" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ADMIN – TOGGLE SWITCH
   ═══════════════════════════════════════════ */

function Toggle({ checked, onChange, label }) {
  return (
    <label className="toggle-row">
      <span className="toggle-label">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        className={`toggle-switch ${checked ? 'on' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle-knob" />
      </button>
    </label>
  );
}

/* ═══════════════════════════════════════════
   ADMIN – CRUD SECTION (reusable)
   ═══════════════════════════════════════════ */

/* ═══════════════════════════════════════════
   ADMIN – COURSES CRUD (with points)
   ═══════════════════════════════════════════ */

function CoursesCrud({ toast }) {
  const [items, setItems] = React.useState([]);
  const [form, setForm] = React.useState({ code: '', title: '', duration: '', level: '' });
  const [points, setPoints] = React.useState(['']);
  const [editing, setEditing] = React.useState(null);
  const [deleteId, setDeleteId] = React.useState(null);

  const load = async () => {
    try {
      const res = await api.get('/admin/courses');
      setItems(res.data);
    } catch { /* */ }
  };

  React.useEffect(() => { load(); }, []);

  const addPoint = () => setPoints([...points, '']);
  const removePoint = (idx) => setPoints(points.filter((_, i) => i !== idx));
  const updatePoint = (idx, val) => { const p = [...points]; p[idx] = val; setPoints(p); };

  const save = async (e) => {
    e.preventDefault();
    const filtered = points.filter(p => p.trim());
    if (filtered.length === 0) { toast.show('Add at least one description point', 'error'); return; }
    const payload = { ...form, description: JSON.stringify(filtered) };
    try {
      if (editing) {
        await api.put(`/admin/courses/${editing}`, payload);
        toast.show('Course updated');
      } else {
        await api.post('/admin/courses', payload);
        toast.show('Course added');
      }
      setForm({ code: '', title: '', duration: '', level: '' });
      setPoints(['']);
      setEditing(null);
      await load();
    } catch { toast.show('Operation failed', 'error'); }
  };

  const startEdit = (item) => {
    setForm({ code: item.code || '', title: item.title || '', duration: item.duration || '', level: item.level || '' });
    setPoints(parsePoints(item.description).length ? parsePoints(item.description) : ['']);
    setEditing(item.id);
  };

  const cancelEdit = () => {
    setForm({ code: '', title: '', duration: '', level: '' });
    setPoints(['']);
    setEditing(null);
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/admin/courses/${deleteId}`);
      toast.show('Course deleted');
      setDeleteId(null);
      await load();
    } catch { toast.show('Delete failed', 'error'); setDeleteId(null); }
  };

  return (
    <div>
      {deleteId && (
        <ConfirmDialog
          message="This course will be permanently removed. This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}

      {/* Form */}
      <div className="admin-panel">
        <div className="admin-panel-header">
          <h2>{editing ? I.pencil() : I.plus()}{editing ? ' Edit Course' : ' Add New Course'}</h2>
          {editing && <button className="btn btn-ghost btn-sm" onClick={cancelEdit}>{I.x(16)} Cancel</button>}
        </div>
        <form className="grid-form" onSubmit={save}>
          <div className="form-group"><label>Code</label><input placeholder="e.g. SMAW-3G" value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} /></div>
          <div className="form-group"><label>Title</label><input placeholder="e.g. ARC Welding (SMAW) 3G/4G/6G" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
          <div className="form-group"><label>Duration</label><input placeholder="e.g. 2 - 5 days" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} /></div>
          <div className="form-group"><label>Level</label><input placeholder="e.g. Beginner to Advanced" value={form.level} onChange={e => setForm({ ...form, level: e.target.value })} /></div>
          <div className="form-group full-width">
            <label>Description Points</label>
            <div className="points-list">
              {points.map((pt, idx) => (
                <div className="point-row" key={idx}>
                  <span className="point-number">{idx + 1}.</span>
                  <input placeholder={`Point ${idx + 1}`} value={pt} onChange={e => updatePoint(idx, e.target.value)} />
                  {points.length > 1 && (
                    <button type="button" className="btn-icon danger" onClick={() => removePoint(idx)} title="Remove point">{I.x(16)}</button>
                  )}
                </div>
              ))}
              <button type="button" className="btn btn-ghost btn-sm" onClick={addPoint}>{I.plus(14)} Add New Point</button>
            </div>
          </div>
          <div className="form-actions full-width">
            <button className="btn btn-primary btn-sm" type="submit">{editing ? 'Update' : 'Add'} Course</button>
          </div>
        </form>
      </div>

      {/* List */}
      <div className="admin-panel">
        <div className="admin-panel-header">
          <h2>All Courses <span className="panel-count">{items.length}</span></h2>
        </div>
        {items.length === 0 ? (
          <div className="admin-list-empty">{I.inbox(48)}<p>No courses yet. Add your first one above.</p></div>
        ) : (
          <div className="admin-list">
            {items.map(item => (
              <div key={item.id} className="admin-list-item">
                <div className="item-content">
                  <h4><span className="pill" style={{ marginRight: '.5rem' }}>{item.code}</span>{item.title}</h4>
                  <ul className="points-preview">
                    {parsePoints(item.description).map((pt, i) => <li key={i}>{pt}</li>)}
                  </ul>
                  <small>{item.duration} &middot; {item.level}</small>
                </div>
                <div className="item-actions">
                  <button className="btn-icon" onClick={() => startEdit(item)} title="Edit">{I.pencil()}</button>
                  <button className="btn-icon danger" onClick={() => setDeleteId(item.id)} title="Delete">{I.trash()}</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CrudSection({ title, endpoint, fields, renderItem, toast }) {
  const [items, setItems] = React.useState([]);
  const [form, setForm] = React.useState({});
  const [editing, setEditing] = React.useState(null);
  const [deleteId, setDeleteId] = React.useState(null);

  const load = async () => {
    try {
      const res = await api.get(endpoint);
      setItems(res.data);
    } catch { /* handled upstream */ }
  };

  React.useEffect(() => { load(); }, []);

  const save = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`${endpoint}/${editing}`, form);
        toast.show(`${title.slice(0, -1)} updated`);
      } else {
        await api.post(endpoint, form);
        toast.show(`${title.slice(0, -1)} added`);
      }
      setForm({});
      setEditing(null);
      await load();
    } catch {
      toast.show('Operation failed', 'error');
    }
  };

  const startEdit = (item) => {
    const formData = {};
    fields.forEach(f => { formData[f.name] = item[f.name] || ''; });
    setForm(formData);
    setEditing(item.id);
  };

  const cancelEdit = () => {
    setForm({});
    setEditing(null);
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`${endpoint}/${deleteId}`);
      toast.show(`${title.slice(0, -1)} deleted`);
      setDeleteId(null);
      await load();
    } catch {
      toast.show('Delete failed', 'error');
      setDeleteId(null);
    }
  };

  return (
    <div>
      {deleteId && (
        <ConfirmDialog
          message={`This ${title.slice(0, -1).toLowerCase()} will be permanently removed. This action cannot be undone.`}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}

      {/* Form Panel */}
      <div className="admin-panel">
        <div className="admin-panel-header">
          <h2>
            {editing ? I.pencil() : I.plus()}
            {editing ? `Edit ${title.slice(0, -1)}` : `Add New ${title.slice(0, -1)}`}
          </h2>
          {editing && (
            <button className="btn btn-ghost btn-sm" onClick={cancelEdit}>{I.x(16)} Cancel</button>
          )}
        </div>
        <form className="grid-form" onSubmit={save}>
          {fields.map(f => (
            <div key={f.name} className={`form-group ${f.type === 'textarea' ? 'full-width' : ''}`}>
              <label>{f.label}</label>
              {f.type === 'textarea' ? (
                <textarea placeholder={`Enter ${f.label.toLowerCase()}`} rows={3} value={form[f.name] || ''} onChange={e => setForm({ ...form, [f.name]: e.target.value })} />
              ) : f.type === 'select' ? (
                <select value={form[f.name] || ''} onChange={e => setForm({ ...form, [f.name]: e.target.value })}>
                  <option value="">— Select {f.label} —</option>
                  {f.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : (
                <input placeholder={`Enter ${f.label.toLowerCase()}`} value={form[f.name] || ''} onChange={e => setForm({ ...form, [f.name]: e.target.value })} />
              )}
            </div>
          ))}
          <div className="form-actions full-width">
            <button className="btn btn-primary btn-sm" type="submit">
              {editing ? 'Update' : 'Add'} {title.slice(0, -1)}
            </button>
          </div>
        </form>
      </div>

      {/* List Panel */}
      <div className="admin-panel">
        <div className="admin-panel-header">
          <h2>
            All {title}
            <span className="panel-count">{items.length}</span>
          </h2>
        </div>
        {items.length === 0 ? (
          <div className="admin-list-empty">
            {I.inbox(48)}
            <p>No {title.toLowerCase()} yet. Add your first one above.</p>
          </div>
        ) : (
          <div className="admin-list">
            {items.map(item => (
              <div key={item.id} className="admin-list-item">
                {renderItem ? renderItem(item) : (
                  <div className="item-content">
                    <h4>{item.title || item.name || `#${item.id}`}</h4>
                    <p>{item.description || item.quote || item.imageUrl || ''}</p>
                  </div>
                )}
                <div className="item-actions">
                  <button className="btn-icon" onClick={() => startEdit(item)} title="Edit">{I.pencil()}</button>
                  <button className="btn-icon danger" onClick={() => setDeleteId(item.id)} title="Delete">{I.trash()}</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ADMIN – MESSAGES PANEL
   ═══════════════════════════════════════════ */

function MessagesPanel() {
  const [messages, setMessages] = React.useState([]);
  React.useEffect(() => {
    api.get('/admin/messages').then(res => setMessages(res.data)).catch(() => {});
  }, []);

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now - d;
    if (diff < 86400000) return 'Today';
    if (diff < 172800000) return 'Yesterday';
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="admin-panel">
      <div className="admin-panel-header">
        <h2>
          {I.mail()}
          Contact Messages
          <span className="panel-count">{messages.length}</span>
        </h2>
      </div>
      {messages.length === 0 ? (
        <div className="admin-list-empty">
          {I.inbox(48)}
          <p>No messages received yet.</p>
        </div>
      ) : (
        <div className="admin-list">
          {messages.map(m => (
            <div key={m.id} className="message-card">
              <div className="msg-row">
                <div className="msg-avatar">{getInitials(m.name)}</div>
                <div className="msg-content">
                  <div className="msg-header">
                    <strong>{m.name}</strong>
                    <small>{formatDate(m.createdAt)}</small>
                  </div>
                  <div className="msg-meta">{m.email}{m.phone ? ` · ${m.phone}` : ''}</div>
                  <div className="msg-body">{m.message}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════
   ADMIN – SETTINGS PANEL (with visibility toggles)
   ═══════════════════════════════════════════ */

function SettingsPanel({ toast }) {
  const [settings, setSettings] = React.useState({});
  const navigate = useNavigate();

  React.useEffect(() => {
    api.get('/admin/settings').then(res => setSettings(res.data)).catch(() => {
      localStorage.removeItem('fw_token');
      navigate('/admin');
    });
  }, []);

  const saveSettings = async (e) => {
    e.preventDefault();
    try {
      await api.put('/admin/settings', settings);
      toast.show('Settings saved successfully');
    } catch {
      toast.show('Failed to save settings', 'error');
    }
  };

  const update = (field, value) => setSettings({ ...settings, [field]: value });

  return (
    <form onSubmit={saveSettings}>
      {/* Section Visibility */}
      <div className="settings-section">
        <div className="settings-section-header">
          {I.eye()}
          <h3>Section Visibility</h3>
        </div>
        <div className="settings-section-body">
          <p className="settings-hint">Control which sections are visible on the public website. Hidden sections won't appear in navigation or on pages.</p>
          <div className="toggle-grid">
            <Toggle label="About Section" checked={settings.showAbout !== false} onChange={v => update('showAbout', v)} />
            <Toggle label="Services Section" checked={settings.showServices !== false} onChange={v => update('showServices', v)} />
            <Toggle label="Courses Section" checked={settings.showCourses !== false} onChange={v => update('showCourses', v)} />
            <Toggle label="Gallery Section" checked={settings.showGallery !== false} onChange={v => update('showGallery', v)} />
            <Toggle label="Testimonials Section" checked={settings.showTestimonials !== false} onChange={v => update('showTestimonials', v)} />
          </div>
        </div>
      </div>

      {/* Brand Identity */}
      <div className="settings-section">
        <div className="settings-section-header">
          {I.building()}
          <h3>Brand Identity</h3>
        </div>
        <div className="settings-section-body">
          <div className="grid-form">
            <div className="form-group">
              <label>Brand Name</label>
              <input value={settings.brandName || ''} onChange={e => update('brandName', e.target.value)} placeholder="Your brand name" />
            </div>
            <div className="form-group">
              <label>Tagline</label>
              <input value={settings.tagline || ''} onChange={e => update('tagline', e.target.value)} placeholder="Short tagline" />
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="settings-section">
        <div className="settings-section-header">
          {I.phone()}
          <h3>Contact Information</h3>
        </div>
        <div className="settings-section-body">
          <div className="grid-form">
            <div className="form-group">
              <label>Phone</label>
              <input value={settings.phone || ''} onChange={e => update('phone', e.target.value)} placeholder="+65 6000 0000" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input value={settings.email || ''} onChange={e => update('email', e.target.value)} placeholder="hello@example.com" />
            </div>
            <div className="form-group full-width">
              <label>Address</label>
              <input value={settings.address || ''} onChange={e => update('address', e.target.value)} placeholder="Full address" />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="settings-section">
        <div className="settings-section-header">
          {I.type()}
          <h3>Hero Section</h3>
        </div>
        <div className="settings-section-body">
          <div className="grid-form">
            <div className="form-group full-width">
              <label>Hero Title</label>
              <input value={settings.heroTitle || ''} onChange={e => update('heroTitle', e.target.value)} placeholder="Main heading on homepage" />
            </div>
            <div className="form-group full-width">
              <label>Hero Subtitle</label>
              <textarea rows={3} value={settings.heroSubtitle || ''} onChange={e => update('heroSubtitle', e.target.value)} placeholder="Supporting text below the heading" />
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="settings-section">
        <div className="settings-section-header">
          {I.info()}
          <h3>About Section</h3>
        </div>
        <div className="settings-section-body">
          <div className="grid-form">
            <div className="form-group full-width">
              <label>About Title</label>
              <input value={settings.aboutTitle || ''} onChange={e => update('aboutTitle', e.target.value)} placeholder="About section heading" />
            </div>
            <div className="form-group full-width">
              <label>About Text</label>
              <textarea rows={4} value={settings.aboutText || ''} onChange={e => update('aboutText', e.target.value)} placeholder="Describe your business" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="settings-section">
        <div className="settings-section-header">
          {I.grid()}
          <h3>Stats Bar</h3>
        </div>
        <div className="settings-section-body">
          <div className="grid-form">
            <div className="form-group">
              <label>Stat 1 Value</label>
              <input value={settings.stat1Value || ''} onChange={e => update('stat1Value', e.target.value)} placeholder="e.g. 16+" />
            </div>
            <div className="form-group">
              <label>Stat 1 Label</label>
              <input value={settings.stat1Label || ''} onChange={e => update('stat1Label', e.target.value)} placeholder="e.g. Years Experience" />
            </div>
            <div className="form-group">
              <label>Stat 2 Value</label>
              <input value={settings.stat2Value || ''} onChange={e => update('stat2Value', e.target.value)} placeholder="e.g. 5000+" />
            </div>
            <div className="form-group">
              <label>Stat 2 Label</label>
              <input value={settings.stat2Label || ''} onChange={e => update('stat2Label', e.target.value)} placeholder="e.g. Students Trained" />
            </div>
            <div className="form-group">
              <label>Stat 3 Value</label>
              <input value={settings.stat3Value || ''} onChange={e => update('stat3Value', e.target.value)} placeholder="e.g. 98%" />
            </div>
            <div className="form-group">
              <label>Stat 3 Label</label>
              <input value={settings.stat3Label || ''} onChange={e => update('stat3Label', e.target.value)} placeholder="e.g. Pass Rate" />
            </div>
            <div className="form-group">
              <label>Stat 4 Value</label>
              <input value={settings.stat4Value || ''} onChange={e => update('stat4Value', e.target.value)} placeholder="e.g. 200+" />
            </div>
            <div className="form-group">
              <label>Stat 4 Label</label>
              <input value={settings.stat4Label || ''} onChange={e => update('stat4Label', e.target.value)} placeholder="e.g. Projects Completed" />
            </div>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button className="btn btn-primary" type="submit">Save All Settings</button>
      </div>
    </form>
  );
}

/* ═══════════════════════════════════════════
   ADMIN – NAV ITEMS
   ═══════════════════════════════════════════ */

const NAV_ITEMS = [
  { key: 'overview', label: 'Overview', section: 'MAIN', icon: I.grid },
  { key: 'settings', label: 'Settings', section: 'MAIN', icon: I.settings },
  { key: 'banners', label: 'Hero Banners', section: 'CONTENT', icon: I.image },
  { key: 'services', label: 'Services', section: 'CONTENT', icon: I.briefcase },
  { key: 'courses', label: 'Courses', section: 'CONTENT', icon: I.bookOpen },
  { key: 'gallery', label: 'Gallery', section: 'CONTENT', icon: I.image },
  { key: 'certifications', label: 'Certifications', section: 'CONTENT', icon: I.anchor },
  { key: 'testimonials', label: 'Testimonials', section: 'CONTENT', icon: I.messageCircle },
  { key: 'messages', label: 'Messages', section: 'INBOX', icon: I.mail },
];

/* ═══════════════════════════════════════════
   ADMIN – DASHBOARD
   ═══════════════════════════════════════════ */

function Dashboard() {
  const [activeTab, setActiveTab] = React.useState('overview');
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [counts, setCounts] = React.useState({ banners: 0, services: 0, courses: 0, gallery: 0, certifications: 0, testimonials: 0, messages: 0 });
  const navigate = useNavigate();
  const toastHook = useToast();

  React.useEffect(() => {
    Promise.all([
      api.get('/admin/banners').then(r => r.data.length).catch(() => 0),
      api.get('/admin/services').then(r => r.data.length).catch(() => 0),
      api.get('/admin/courses').then(r => r.data.length).catch(() => 0),
      api.get('/admin/gallery').then(r => r.data.length).catch(() => 0),
      api.get('/admin/certifications').then(r => r.data.length).catch(() => 0),
      api.get('/admin/testimonials').then(r => r.data.length).catch(() => 0),
      api.get('/admin/messages').then(r => r.data.length).catch(() => 0),
    ]).then(([banners, services, courses, gallery, certifications, testimonials, messages]) => {
      setCounts({ banners, services, courses, gallery, certifications, testimonials, messages });
    });
  }, [activeTab]);

  const logout = () => {
    localStorage.removeItem('fw_token');
    navigate('/admin');
  };

  const handleNav = (key) => {
    setActiveTab(key);
    setSidebarOpen(false);
  };

  const sections = [];
  let lastSection = null;
  NAV_ITEMS.forEach(item => {
    if (item.section !== lastSection) {
      sections.push({ label: item.section, items: [] });
      lastSection = item.section;
    }
    sections[sections.length - 1].items.push(item);
  });

  return (
    <div className="admin-shell">
      <Toast toast={toastHook.toast} />

      {/* Mobile header */}
      <div className="admin-mobile-header">
        <div className="brand-row">
          <img src="/logo_bom02.png" alt="BOM" className="admin-brand-logo" />
          <h3>{BRAND_SHORT} CMS</h3>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle sidebar">
          {sidebarOpen ? I.x(20) : I.menu(20)}
        </button>
      </div>

      {/* Overlay for mobile sidebar */}
      <div className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)} />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <img src="/logo_bom02.png" alt="BOM" className="admin-brand-logo" />
            <div>
              <h2>{BRAND_SHORT}</h2>
              <p>Content Management</p>
            </div>
          </div>
        </div>
        <div className="sidebar-nav">
          {sections.map((section) => (
            <React.Fragment key={section.label}>
              <div className="nav-group">{section.label}</div>
              {section.items.map(item => (
                <button
                  key={item.key}
                  className={activeTab === item.key ? 'active' : ''}
                  onClick={() => handleNav(item.key)}
                >
                  {item.icon()}
                  {item.label}
                  {item.key !== 'overview' && item.key !== 'settings' && counts[item.key] > 0 && (
                    <span className="nav-badge">{counts[item.key]}</span>
                  )}
                </button>
              ))}
            </React.Fragment>
          ))}
        </div>
        <div className="sidebar-footer">
          <Link to="/" className="btn-back-site">{I.home(16)} View Website</Link>
          <button onClick={logout}>{I.logOut(16)} Sign Out</button>
        </div>
      </aside>

      {/* Main content */}
      <main className="admin-main">
        {activeTab === 'overview' && (
          <>
            <div className="welcome-banner">
              <h1>Welcome back, Admin</h1>
              <p>Here's an overview of your website content and recent activity.</p>
            </div>
            <div className="admin-stats">
              <div className="admin-stat-card" onClick={() => setActiveTab('services')}>
                <div className="stat-icon-wrap blue">{I.briefcase(20)}</div>
                <div className="stat-label">Services</div>
                <div className="stat-value">{counts.services}</div>
              </div>
              <div className="admin-stat-card" onClick={() => setActiveTab('courses')}>
                <div className="stat-icon-wrap green">{I.bookOpen(20)}</div>
                <div className="stat-label">Courses</div>
                <div className="stat-value">{counts.courses}</div>
              </div>
              <div className="admin-stat-card" onClick={() => setActiveTab('gallery')}>
                <div className="stat-icon-wrap purple">{I.image(20)}</div>
                <div className="stat-label">Gallery Items</div>
                <div className="stat-value">{counts.gallery}</div>
              </div>
              <div className="admin-stat-card" onClick={() => setActiveTab('certifications')}>
                <div className="stat-icon-wrap green">{I.anchor(20)}</div>
                <div className="stat-label">Certifications</div>
                <div className="stat-value">{counts.certifications}</div>
              </div>
              <div className="admin-stat-card" onClick={() => setActiveTab('testimonials')}>
                <div className="stat-icon-wrap amber">{I.messageCircle(20)}</div>
                <div className="stat-label">Testimonials</div>
                <div className="stat-value">{counts.testimonials}</div>
              </div>
              <div className="admin-stat-card" onClick={() => setActiveTab('messages')}>
                <div className="stat-icon-wrap rose">{I.mail(20)}</div>
                <div className="stat-label">Messages</div>
                <div className="stat-value">{counts.messages}</div>
              </div>
            </div>
            <div className="admin-panel">
              <div className="admin-panel-header">
                <h2>{I.bolt()} Quick Actions</h2>
              </div>
              <div className="quick-actions">
                <button className="quick-action-btn" onClick={() => setActiveTab('services')}>{I.briefcase(22)}<span>Manage Services</span></button>
                <button className="quick-action-btn" onClick={() => setActiveTab('courses')}>{I.bookOpen(22)}<span>Manage Courses</span></button>
                <button className="quick-action-btn" onClick={() => setActiveTab('gallery')}>{I.image(22)}<span>Manage Gallery</span></button>
                <button className="quick-action-btn" onClick={() => setActiveTab('testimonials')}>{I.messageCircle(22)}<span>Testimonials</span></button>
                <button className="quick-action-btn" onClick={() => setActiveTab('messages')}>{I.mail(22)}<span>View Messages</span></button>
                <button className="quick-action-btn" onClick={() => setActiveTab('settings')}>{I.settings(22)}<span>Site Settings</span></button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'settings' && (
          <>
            <div className="admin-topbar">
              <h1>Site Settings</h1>
              <p>Configure your website's core content, contact information, and section visibility.</p>
            </div>
            <SettingsPanel toast={toastHook} />
          </>
        )}

        {activeTab === 'banners' && (
          <>
            <div className="admin-topbar">
              <h1>Hero Banners</h1>
              <p>Manage the rotating banner images displayed on the homepage hero section.</p>
            </div>
            <CrudSection
              title="Hero Banners"
              endpoint="/admin/banners"
              fields={[
                { name: 'imageUrl', label: 'Image URL' },
                { name: 'tag', label: 'Tag Line' },
                { name: 'title', label: 'Title' },
                { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
                { name: 'ctaLabel', label: 'Button 1 Label' },
                { name: 'ctaLink', label: 'Button 1 Link' },
                { name: 'cta2Label', label: 'Button 2 Label' },
                { name: 'cta2Link', label: 'Button 2 Link' },
                { name: 'sortOrder', label: 'Sort Order' }
              ]}
              renderItem={(item) => (
                <>
                  <img className="item-thumb" src={item.imageUrl || 'https://placehold.co/112x84?text=Banner'} alt={item.title} />
                  <div className="item-content">
                    <h4>{item.title}</h4>
                    <p>{item.subtitle}</p>
                    <small>Tag: {item.tag} &middot; Order: {item.sortOrder}</small>
                  </div>
                </>
              )}
              toast={toastHook}
            />
          </>
        )}

        {activeTab === 'services' && (
          <>
            <div className="admin-topbar">
              <h1>Services</h1>
              <p>Manage the services displayed on your website.</p>
            </div>
            <CrudSection
              title="Services"
              endpoint="/admin/services"
              fields={[
                { name: 'title', label: 'Title' },
                { name: 'description', label: 'Description', type: 'textarea' }
              ]}
              renderItem={(item) => (
                <div className="item-content">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              )}
              toast={toastHook}
            />
          </>
        )}

        {activeTab === 'courses' && (
          <>
            <div className="admin-topbar">
              <h1>Courses</h1>
              <p>Manage training programs and course listings.</p>
            </div>
            <CoursesCrud toast={toastHook} />
          </>
        )}

        {activeTab === 'gallery' && (
          <>
            <div className="admin-topbar">
              <h1>Gallery</h1>
              <p>Manage training floor, project and facility images organized by category.</p>
            </div>
            <CrudSection
              title="Gallery Items"
              endpoint="/admin/gallery"
              fields={[
                { name: 'title', label: 'Title' },
                { name: 'imageUrl', label: 'Image URL' },
                { name: 'category', label: 'Category', type: 'select', options: [
                  { value: 'Training', label: 'Training' },
                  { value: 'Projects', label: 'Projects' },
                  { value: 'Facilities', label: 'Facilities' },
                  { value: 'Certifications', label: 'Certifications' },
                ] },
                { name: 'description', label: 'Description', type: 'textarea' },
                { name: 'sortOrder', label: 'Sort Order' }
              ]}
              renderItem={(item) => (
                <>
                  <img className="item-thumb" src={item.imageUrl || 'https://placehold.co/112x84?text=IMG'} alt={item.title} />
                  <div className="item-content">
                    <h4>{item.title}</h4>
                    <p>{item.description || item.imageUrl}</p>
                    <small>{item.category && <span className="pill">{item.category}</span>} Order: {item.sortOrder || '—'}</small>
                  </div>
                </>
              )}
              toast={toastHook}
            />
          </>
        )}

        {activeTab === 'certifications' && (
          <>
            <div className="admin-topbar">
              <h1>Certifications &amp; Accreditations</h1>
              <p>Manage company and course-level certifications.</p>
            </div>
            <CrudSection
              title="Certifications"
              endpoint="/admin/certifications"
              fields={[
                { name: 'name', label: 'Name' },
                { name: 'issuingBody', label: 'Issuing Body' },
                { name: 'imageUrl', label: 'Image URL' },
                { name: 'type', label: 'Type', type: 'select', options: [
                  { value: 'COMPANY', label: 'Company-level' },
                  { value: 'COURSE', label: 'Course-specific' },
                ] },
                { name: 'courseId', label: 'Course ID (for course-specific)' },
                { name: 'sortOrder', label: 'Sort Order' },
                { name: 'description', label: 'Description', type: 'textarea' }
              ]}
              renderItem={(item) => (
                <>
                  <img className="item-thumb" src={item.imageUrl || 'https://placehold.co/112x84?text=Cert'} alt={item.name} />
                  <div className="item-content">
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                    <small><span className="pill">{item.type}</span> {item.issuingBody}{item.courseId ? ` · Course #${item.courseId}` : ''}</small>
                  </div>
                </>
              )}
              toast={toastHook}
            />
          </>
        )}

        {activeTab === 'testimonials' && (
          <>
            <div className="admin-topbar">
              <h1>Testimonials</h1>
              <p>Manage client reviews and testimonials.</p>
            </div>
            <CrudSection
              title="Testimonials"
              endpoint="/admin/testimonials"
              fields={[
                { name: 'name', label: 'Name' },
                { name: 'company', label: 'Company' },
                { name: 'quote', label: 'Quote', type: 'textarea' }
              ]}
              renderItem={(item) => (
                <div className="item-content">
                  <h4>{item.name} <small style={{ fontWeight: 400, color: '#94a3b8' }}>&mdash; {item.company}</small></h4>
                  <p style={{ fontStyle: 'italic' }}>"{item.quote}"</p>
                </div>
              )}
              toast={toastHook}
            />
          </>
        )}

        {activeTab === 'messages' && (
          <>
            <div className="admin-topbar">
              <h1>Messages</h1>
              <p>View enquiries submitted through the contact form.</p>
            </div>
            <MessagesPanel />
          </>
        )}
      </main>
    </div>
  );
}

/* ═══════════════════════════════════════════
   APP ROUTES
   ═══════════════════════════════════════════ */

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id" element={<CourseDetailPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/certifications" element={<CertificationsPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<Protected><Dashboard /></Protected>} />
      </Routes>
    </>
  );
}
