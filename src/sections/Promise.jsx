import { motion } from 'framer-motion';
import styles from './Promise.module.css';

const ITEMS = [
  {
    t: 'Professional Writers & Researchers',
    d: 'Trained, experienced writers with degrees in every field — from nursing and law to business, engineering and the arts.',
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>),
  },
  {
    t: 'Plagiarism-Free · Turnitin Report',
    d: 'Every submission is written from scratch and checked with Turnitin. You get the report along with your final work — always.',
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>),
  },
  {
    t: 'High Grades, Guaranteed',
    d: 'We work strictly to your instructions and rubric so your work scores. If it doesn\'t, we revise until it does — free.',
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m12 3-2.5 6-6.5.5 5 4.5-1.5 6.5L12 17l5.5 3.5-1.5-6.5 5-4.5-6.5-.5L12 3z"/></svg>),
  },
  {
    t: '24/7 Support',
    d: 'Real people answering on WhatsApp — day, night, and weekends. When you have a deadline, we\'re awake with you.',
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>),
  },
];

export default function WhyUs() {
  return (
    <section className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Why Letteropedia</span>
          <h2 className={styles.title}>Four reasons clients<br/>keep coming back.</h2>
        </div>

        <div className={styles.grid}>
          {ITEMS.map((it, i) => (
            <motion.div key={it.t}
              className={styles.item}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
            >
              <span className={styles.icon}>{it.icon}</span>
              <h4>{it.t}</h4>
              <p>{it.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
