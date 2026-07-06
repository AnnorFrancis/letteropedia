import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/services';
import styles from './CTA.module.css';

export default function CTA() {
  const whatsappHref = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent('Hi Letteropedia — I need academic help.')}`;

  return (
    <section className={styles.section}>
      <div className="container">
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.orb1}></div>
          <div className={styles.orb2}></div>

          <div className={styles.content}>
            <span className="eyebrow" style={{ color: 'var(--orange)' }}>Meeting your deadline?</span>
            <h2 className={styles.title}>
              Talk to us. We reply<br/>in a few minutes.
            </h2>
            <p className={styles.lede}>
              No matter your academic work's length or complexity, we're always here to help.
              Send us your instructions and we'll do our best to assist.
            </p>

            <div className={styles.actions}>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.primary}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.885 3.488"/></svg>
                Chat on WhatsApp
              </a>
              <Link to="/services" className={styles.secondary}>Browse services →</Link>
            </div>

            <div className={styles.phones}>
              <span>Or call directly</span>
              <a href={`tel:${BRAND.phones[0].replace(/\s/g, '')}`}>{BRAND.phones[0]}</a>
              <em>·</em>
              <a href={`tel:${BRAND.phones[1].replace(/\s/g, '')}`}>{BRAND.phones[1]}</a>
            </div>
          </div>

          <div className={styles.factors}>
            <h4>Price is based on:</h4>
            <ul>
              <li><span>01</span>Academic level</li>
              <li><span>02</span>Number of pages / words</li>
              <li><span>03</span>Urgency / deadline</li>
            </ul>
            <span className={styles.footNote}>Instant estimate on any service. Final quote confirmed within minutes.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
