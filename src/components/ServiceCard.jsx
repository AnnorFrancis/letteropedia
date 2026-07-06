import { motion } from 'framer-motion';
import styles from './ServiceCard.module.css';

const CAT_LABEL = {
  papers: 'Papers',
  letters: 'Letters',
  exams: 'Exams',
  analysis: 'Analysis',
  business: 'Business',
  extras: 'Extras',
};

export default function ServiceCard({ service, onView, onAdd, index = 0 }) {
  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.top}>
        <span className={styles.cat}>{CAT_LABEL[service.category] || service.category}</span>
        {service.badge && <span className={styles.badge}>{service.badge}</span>}
      </div>
      <h3 className={styles.name} onClick={() => onView?.(service)}>{service.name}</h3>
      <p className={styles.tagline}>{service.tagline}</p>

      <div className={styles.meta}>
        <div>
          <span>From</span>
          <strong>GH₵ {service.from}</strong>
          <em>{service.unit}</em>
        </div>
        <div>
          <span>Turnaround</span>
          <strong className={styles.turn}>{service.turnaround}</strong>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.primary} onClick={() => onAdd?.(service)}>
          Add to quote
        </button>
        <button className={styles.secondary} onClick={() => onView?.(service)}>
          Details →
        </button>
      </div>
    </motion.article>
  );
}
