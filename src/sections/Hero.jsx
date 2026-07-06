import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/services';
import styles from './Hero.module.css';

export default function Hero() {
  const whatsappHref = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent('Hi Letteropedia — I need help with a project.')}`;

  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.textCol}>
            <motion.span
              className={styles.badgePill}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={styles.dot}></span>
              Trusted worldwide · 24/7 support
            </motion.span>

            <h1 className={styles.title}>
              <span className={styles.line}>
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className={styles.inner}
                >Struggling with</motion.span>
              </span>
              <span className={styles.line}>
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className={styles.inner}
                >your <em>assignments</em>?</motion.span>
              </span>
              <span className={styles.line}>
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={styles.inner}
                >We've got you.</motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className={styles.lede}
            >
              Deadlines looming? Overwhelmed by essays, research papers, or that
              dreaded thesis? Letteropedia connects you with expert academic writers who
              deliver plagiarism-free work — on time, every time.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className={styles.actions}
            >
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.primary}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.885 3.488"/></svg>
                Chat on WhatsApp
              </a>
              <Link to="/services" className={styles.secondary}>Browse services →</Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className={styles.trustRow}
            >
              <div className={styles.trustItem}>
                <strong>4.9★</strong>
                <span>1,200+ reviews</span>
              </div>
              <div className={styles.divider}></div>
              <div className={styles.trustItem}>
                <strong>24/7</strong>
                <span>Support</span>
              </div>
              <div className={styles.divider}></div>
              <div className={styles.trustItem}>
                <strong>100%</strong>
                <span>Plagiarism-free</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            className={styles.mediaCol}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.orb}></div>
            <div className={styles.orb2}></div>
            <div className={styles.card}>
              <div className={styles.cardHead}>
                <div>
                  <span>Live · today</span>
                  <h4>247 papers in progress</h4>
                </div>
                <span className={styles.pulseDot}></span>
              </div>
              <div className={styles.rows}>
                {[
                  { t: 'Research Paper · Marketing', s: 'Due in 18h', p: 88 },
                  { t: 'SOP · MSc in Data Science',  s: 'Due tomorrow', p: 62 },
                  { t: 'Thesis Chapter 3',           s: 'Due in 4 days', p: 34 },
                  { t: 'Lab Report · Chemistry',     s: 'Due today',    p: 96 },
                ].map((r, i) => (
                  <div className={styles.row} key={i}>
                    <div className={styles.rowText}>
                      <span>{r.t}</span>
                      <em>{r.s}</em>
                    </div>
                    <div className={styles.prog}>
                      <div className={styles.progBar} style={{ width: `${r.p}%` }}></div>
                    </div>
                    <strong>{r.p}%</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.floatBadge}>
              <span className={styles.badgeIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
              </span>
              <div>
                <strong>0% Plagiarism</strong>
                <em>Turnitin report attached</em>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
