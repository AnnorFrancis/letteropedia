import { motion } from 'framer-motion';
import styles from './About.module.css';

const QUOTES = [
  {
    text: 'I was drowning in a Master\'s thesis while working full-time. Letteropedia delivered chapter by chapter, on time, and I passed with distinction. Life saver.',
    author: 'Adwoa M.',
    role: 'MSc Public Health',
  },
  {
    text: 'They wrote my Canadian visa proof-of-funds letter in less than 24 hours. Clean, professional, and my visa was approved. Recommend to everyone.',
    author: 'Kwesi O.',
    role: 'Now studying in Toronto',
  },
  {
    text: 'Nursing school PICOT questions were killing me. These guys nailed it every single week. Two years in and still my go-to team.',
    author: 'Rita A.',
    role: 'BSN, University of Ghana',
  },
];

export default function About() {
  return (
    <section className={`section-padding ${styles.section}`}>
      <div className="container">
        <motion.div
          className={styles.imageWrap}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src="/images/study.png" alt="Premium study space" className={styles.image} />
        </motion.div>

        <div className={styles.head}>
          <span className="eyebrow">What clients say</span>
          <h2 className={styles.title}>Real reviews from<br/><em>real students.</em></h2>
        </div>

        <div className={styles.grid}>
          {QUOTES.map((q, i) => (
            <motion.blockquote
              key={i}
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.stars}>{'★★★★★'}</div>
              <p>{q.text}</p>
              <cite>
                <strong>{q.author}</strong>
                <em>{q.role}</em>
              </cite>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
