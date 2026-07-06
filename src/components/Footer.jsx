import { Link } from 'react-router-dom';
import { BRAND } from '../data/services';
import styles from './Footer.module.css';

export default function Footer() {
  const whatsappHref = `https://wa.me/${BRAND.whatsapp}`;
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <div className={styles.logo}>
              <span className={styles.logoL}>L</span>etteropedia
            </div>
            <p className={styles.blurb}>
              Academic writing done right. Professional writers, plagiarism-free work,
              on-time delivery — trusted by students in Ghana and around the world.
            </p>
            <div className={styles.contact}>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <a href={`tel:${BRAND.phones[0].replace(/\s/g, '')}`}>{BRAND.phones[0]}</a>
              <a href={`tel:${BRAND.phones[1].replace(/\s/g, '')}`}>{BRAND.phones[1]}</a>
            </div>
          </div>

          <div className={styles.col}>
            <h4>Popular Services</h4>
            <Link to="/services?cat=papers">Papers & Assignments</Link>
            <Link to="/services?cat=letters">Letters & Applications</Link>
            <Link to="/services?cat=exams">Exams & Tests</Link>
            <Link to="/services?cat=analysis">Analysis & Research</Link>
            <Link to="/services?cat=business">Business & Projects</Link>
          </div>

          <div className={styles.col}>
            <h4>Company</h4>
            <Link to="/">Home</Link>
            <Link to="/services">All services</Link>
            <Link to="/contact">Contact</Link>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            <Link to="/admin">Admin Dashboard</Link>
          </div>

          <div className={styles.col}>
            <h4>Follow</h4>
            <a href={`https://instagram.com/${BRAND.socials.instagram}`} target="_blank" rel="noopener noreferrer">Instagram — @{BRAND.socials.instagram}</a>
            <a href={`https://tiktok.com/@${BRAND.socials.tiktok}`} target="_blank" rel="noopener noreferrer">TikTok — @{BRAND.socials.tiktok}</a>
            <a href={`https://facebook.com/${BRAND.socials.facebook}`} target="_blank" rel="noopener noreferrer">Facebook — {BRAND.socials.facebook}</a>
          </div>
        </div>

        <div className={styles.bar}>
          <span>© {new Date().getFullYear()} Letteropedia · Ghana & Worldwide</span>
          <span>Original work · Plagiarism-free · On time.</span>
        </div>
      </div>
    </footer>
  );
}
