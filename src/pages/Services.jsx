import { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import ServiceModal from '../components/ServiceModal';
import { CATEGORIES, SERVICES } from '../data/services';
import { basketApi } from '../hooks/useBasket';
import styles from './Services.module.css';

const SORTS = [
  { id: 'featured',   label: 'Featured' },
  { id: 'price-asc',  label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
];

export default function Services() {
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat') || 'all';
  const [sort, setSort] = useState('featured');
  const [view, setView] = useState(null);

  useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  const filtered = useMemo(() => {
    let list = cat === 'all' ? SERVICES : SERVICES.filter(s => s.category === cat);
    switch (sort) {
      case 'price-asc':  list = [...list].sort((a, b) => a.from - b.from); break;
      case 'price-desc': list = [...list].sort((a, b) => b.from - a.from); break;
      default: break;
    }
    return list;
  }, [cat, sort]);

  const setCat = (id) => {
    if (id === 'all') setParams({}, { replace: true });
    else setParams({ cat: id }, { replace: true });
  };

  return (
    <div className="page">
      <section className={styles.hero}>
        <div className="container">
          <span className="eyebrow">Our services</span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={styles.title}
          >
            {CATEGORIES.find(c => c.id === cat)?.label || 'All Services'}
            <small>{filtered.length} {filtered.length === 1 ? 'service' : 'services'} available</small>
          </motion.h1>
          <p className={styles.lede}>
            Every service comes with a Turnitin plagiarism report, free revisions, and 24/7 support.
            Add what you need to your quote basket — we'll bundle it for a single price on WhatsApp.
          </p>
        </div>
      </section>

      <section className={styles.controls}>
        <div className="container">
          <div className={styles.bar}>
            <div className={styles.cats}>
              {CATEGORIES.map(c => (
                <button
                  key={c.id}
                  onClick={() => setCat(c.id)}
                  className={`${styles.chip} ${cat === c.id ? styles.chipActive : ''}`}
                >{c.label}</button>
              ))}
            </div>
            <div className={styles.sort}>
              <span className={styles.sortLabel}>Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className={styles.select}>
                {SORTS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.gridSection}>
        <div className="container">
          <AnimatePresence mode="popLayout">
            <motion.div key={`${cat}-${sort}`} className={styles.grid}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filtered.map((s, i) => (
                <ServiceCard
                  key={s.id}
                  service={s}
                  index={i}
                  onView={setView}
                  onAdd={(srv, opts) => basketApi.add(srv, opts)}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className={styles.empty}>
              <p>Nothing here yet — try another category.</p>
            </div>
          )}
        </div>
      </section>

      <ServiceModal service={view} onClose={() => setView(null)} onAdd={(s, o) => basketApi.add(s, o)} />
    </div>
  );
}
