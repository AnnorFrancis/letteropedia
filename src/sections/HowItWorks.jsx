import { motion } from 'framer-motion';
import styles from './HowItWorks.module.css';

const STEPS = [
  {
    n: '01',
    t: 'Send us your details',
    d: 'Message us on WhatsApp with your assignment, prompt, deadline and academic level. Attach any files you have.',
  },
  {
    n: '02',
    t: 'Get an instant quote',
    d: 'Our team responds within minutes with a clear price, timeline and a suggested writer for your subject.',
  },
  {
    n: '03',
    t: 'Approve and relax',
    d: 'Confirm the quote, make a small deposit and we get to work. Live progress updates while you focus on the rest of life.',
  },
  {
    n: '04',
    t: 'Receive your work',
    d: 'Delivered on time with a Turnitin plagiarism report. Free revisions until you\'re fully happy.',
  },
];

export default function HowItWorks() {
  return (
    <section className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">How it works</span>
          <h2 className={styles.title}>Four steps.<br/><em>Zero stress.</em></h2>
          <p className={styles.lede}>
            Getting quality academic help should be simple. Here's how we make it that way.
          </p>
        </div>

        <div className={styles.grid}>
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              className={styles.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.num}>{s.n}</div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              {i < STEPS.length - 1 && <span className={styles.connector}></span>}
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.imageWrap}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src="/images/pen.png" alt="Elegant writing pen" className={styles.image} />
        </motion.div>
      </div>
    </section>
  );
}
