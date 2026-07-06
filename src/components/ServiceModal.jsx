import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useMemo } from 'react';
import { LEVELS, URGENCIES } from '../data/services';
import styles from './ServiceModal.module.css';

export default function ServiceModal({ service, onClose, onAdd }) {
  const [level, setLevel] = useState('undergrad');
  const [pages, setPages] = useState(1);
  const [urgency, setUrgency] = useState('3d');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setLevel('undergrad');
    setPages(1);
    setUrgency('3d');
    setNotes('');
  }, [service]);

  useEffect(() => {
    document.body.style.overflow = service ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [service]);

  const estimated = useMemo(() => {
    if (!service) return 0;
    const u = URGENCIES.find(u => u.id === urgency)?.mult || 1;
    const levelMult = level === 'phd' ? 1.4 : level === 'masters' ? 1.2 : level === 'undergrad' ? 1 : 0.85;
    if (service.unit === 'per page' || service.unit === 'per slide' || service.unit === 'per minute' || service.unit === 'per source' || service.unit === 'per post') {
      return Math.round(service.from * pages * u * levelMult);
    }
    return Math.round(service.from * u * levelMult);
  }, [service, level, pages, urgency]);

  if (!service) return null;

  const perUnitService = service.unit === 'per page' || service.unit === 'per slide' || service.unit === 'per minute' || service.unit === 'per source' || service.unit === 'per post';

  return (
    <AnimatePresence>
      {service && (
        <>
          <motion.div className={styles.overlay}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.div className={styles.modal}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <button className={styles.close} onClick={onClose} aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>

            <div className={styles.grid}>
              <div className={styles.left}>
                <span className="eyebrow">{service.category}</span>
                <h2 className={styles.name}>{service.name}</h2>
                <p className={styles.tagline}>{service.tagline}</p>
                <p className={styles.story}>{service.story}</p>

                <div className={styles.factsRow}>
                  <div className={styles.fact}>
                    <span>From</span>
                    <strong>GH₵ {service.from} <em>{service.unit}</em></strong>
                  </div>
                  <div className={styles.fact}>
                    <span>Turnaround</span>
                    <strong>{service.turnaround}</strong>
                  </div>
                </div>

                <div className={styles.trustList}>
                  <div><span>✓</span> Written by subject-matter experts</div>
                  <div><span>✓</span> Turnitin plagiarism report attached</div>
                  <div><span>✓</span> Free revisions until you're happy</div>
                  <div><span>✓</span> 100% confidential — your details stay private</div>
                </div>
              </div>

              <div className={styles.right}>
                <div className={styles.rightHead}>
                  <span className="eyebrow">Configure your request</span>
                  <h3>Instant estimate</h3>
                </div>

                <div className={styles.field}>
                  <span className={styles.label}>Academic level</span>
                  <div className={styles.chipRow}>
                    {LEVELS.map(l => (
                      <button key={l.id}
                        className={`${styles.chip} ${level === l.id ? styles.chipOn : ''}`}
                        onClick={() => setLevel(l.id)}
                      >{l.label}</button>
                    ))}
                  </div>
                </div>

                {perUnitService && (
                  <div className={styles.field}>
                    <span className={styles.label}>How many {service.unit.replace('per ', '')}s?</span>
                    <div className={styles.qty}>
                      <button onClick={() => setPages(Math.max(1, pages - 1))}>−</button>
                      <span>{pages}</span>
                      <button onClick={() => setPages(pages + 1)}>+</button>
                    </div>
                  </div>
                )}

                <div className={styles.field}>
                  <span className={styles.label}>Deadline</span>
                  <select className={styles.select} value={urgency} onChange={(e) => setUrgency(e.target.value)}>
                    {URGENCIES.map(u => <option key={u.id} value={u.id}>{u.label}</option>)}
                  </select>
                </div>

                <div className={styles.field}>
                  <span className={styles.label}>Any specific instructions? (optional)</span>
                  <textarea className={styles.textarea} value={notes} onChange={(e) => setNotes(e.target.value)} rows="3" placeholder="Word count, referencing style, prompt..." />
                </div>

                <div className={styles.estimate}>
                  <div>
                    <span>Estimated total</span>
                    <strong>GH₵ {estimated.toLocaleString()}</strong>
                    <em>Final quote confirmed after review</em>
                  </div>
                </div>

                <button className={styles.add} onClick={() => {
                  onAdd(service, { level, pages, urgency, notes });
                  onClose();
                }}>
                  Add to quote basket
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
