import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './Categories.module.css';

const CATS = [
  {
    id: 'papers',
    title: 'Papers & Assignments',
    desc: 'Essays, research papers, dissertations, theses, case studies, lab reports.',
    items: ['Essay', 'Research Paper', 'Thesis', 'Dissertation', 'Case Study', 'Lab Report'],
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 12h8"/><path d="M8 16h5"/></svg>),
  },
  {
    id: 'letters',
    title: 'Letters & Applications',
    desc: 'CVs, cover letters, SOPs, scholarship essays, recommendation letters.',
    items: ['CV / Résumé', 'Cover Letter', 'SOP', 'Personal Statement', 'Scholarship Essay', 'Letter of Intent'],
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/></svg>),
  },
  {
    id: 'exams',
    title: 'Exams & Tests',
    desc: 'Online tests, quizzes, coursework, PICOT questions, SOAP notes.',
    items: ['Online Test/Exam', 'Quiz', 'Online Coursework', 'PICOT Question', 'SOAP Notes'],
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>),
  },
  {
    id: 'analysis',
    title: 'Analysis & Research',
    desc: 'Data analysis, literature analysis, journal articles, book & movie reviews.',
    items: ['Data Analysis', 'Literature Analysis', 'Journal Article', 'Book Report', 'Book Review'],
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3v18h18"/><path d="M18.7 8 13 13.7 9.4 10 4 15.4"/></svg>),
  },
  {
    id: 'business',
    title: 'Business & Projects',
    desc: 'Business proposals, business plans, internship reports, project works.',
    items: ['Business Plan', 'Business Proposal', 'Project Works', 'Internship Report', 'Admission Essay'],
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>),
  },
  {
    id: 'extras',
    title: 'Extras',
    desc: 'PowerPoint, transcription, bibliography, summaries, creative writing.',
    items: ['PowerPoint', 'Transcription', 'Bibliography', 'Summary', 'Creative Writing'],
    icon: (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2 15 8l6 1-4.5 4 1 6.5L12 16l-5.5 3.5 1-6.5L3 9l6-1 3-6z"/></svg>),
  },
];

export default function Categories() {
  return (
    <section className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={styles.head}>
          <div>
            <span className="eyebrow">What we help with</span>
            <h2 className={styles.title}>Every kind of academic writing<br/><em className={styles.italic}>you'll ever need.</em></h2>
          </div>
          <Link to="/services" className={styles.all}>View all services →</Link>
        </div>

        <div className={styles.grid}>
          {CATS.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={styles.card}
            >
              <Link to={`/services?cat=${c.id}`} className={styles.link}>
                <span className={styles.icon}>{c.icon}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <ul>
                  {c.items.map(i => <li key={i}>{i}</li>)}
                </ul>
                <span className={styles.arrow}>See all →</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
