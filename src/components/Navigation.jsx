import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { useBasket } from '../hooks/useBasket';
import { BRAND } from '../data/services';
import styles from './Navigation.module.css';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

export default function Navigation({ onOpenBasket }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useBasket();
  const location = useLocation();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h, { passive: true });
    h();
    return () => window.removeEventListener('scroll', h);
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { setOpen(false); }, [location]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const whatsappHref = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent('Hi Letteropedia — I would like a quote for a project.')}`;

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoL}>L</span>etteropedia
        </Link>

        <div className={styles.links}>
          {LINKS.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className={styles.actions}>
          <button className={styles.basketBtn} onClick={onOpenBasket} aria-label="Quote basket">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 3v4a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V3"/><rect x="4" y="7" width="16" height="14" rx="2"/></svg>
            <span>Quote</span>
            {count > 0 && <span className={styles.badge}>{count}</span>}
          </button>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.cta}>
            Get started
          </a>
          <button className={styles.burger} onClick={() => setOpen(true)} aria-label="Menu">
            <span></span><span></span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className={styles.mobileTop}>
              <span className={styles.logo}><span className={styles.logoL}>L</span>etteropedia</span>
              <button className={styles.close} onClick={() => setOpen(false)} aria-label="Close">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <div className={styles.mobileLinks}>
              {LINKS.map((l, i) => (
                <motion.div key={l.to}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NavLink to={l.to} className={styles.mobileLink}>{l.label}</NavLink>
                </motion.div>
              ))}
            </div>
            <div className={styles.mobileFoot}>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <a href={`tel:${BRAND.phones[0].replace(/\s/g, '')}`}>{BRAND.phones[0]}</a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.mobileWa}>Chat on WhatsApp →</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
