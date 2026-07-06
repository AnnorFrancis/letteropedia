import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { useBasket } from '../hooks/useBasket';
import { BRAND, URGENCIES, LEVELS } from '../data/services';
import styles from './QuoteBasket.module.css';

const levelLabel = (id) => LEVELS.find(l => l.id === id)?.label || id;
const urgencyLabel = (id) => URGENCIES.find(u => u.id === id)?.label || id;

export default function QuoteBasket({ open, onClose }) {
  const { items, remove, clear } = useBasket();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const buildWhatsAppMessage = () => {
    const lines = [
      'Hi Letteropedia — I would like a quote for the following:',
      '',
    ];
    items.forEach((it, i) => {
      lines.push(`${i + 1}. ${it.name}`);
      if (it.level) lines.push(`   Level: ${levelLabel(it.level)}`);
      if (it.pages) lines.push(`   Length: ${it.pages} ${it.unit.replace('per ', '')}${it.pages > 1 ? 's' : ''}`);
      if (it.urgency) lines.push(`   Deadline: ${urgencyLabel(it.urgency)}`);
      if (it.notes) lines.push(`   Notes: ${it.notes}`);
      lines.push('');
    });
    lines.push('Please send me a final quote. Thank you!');
    return encodeURIComponent(lines.join('\n'));
  };

  const whatsappHref = items.length
    ? `https://wa.me/${BRAND.whatsapp}?text=${buildWhatsAppMessage()}`
    : `https://wa.me/${BRAND.whatsapp}`;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.aside
            className={styles.drawer}
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className={styles.head}>
              <div>
                <span className="eyebrow">Quote basket</span>
                <h3 className={styles.title}>{items.length} {items.length === 1 ? 'item' : 'items'}</h3>
              </div>
              <button className={styles.close} onClick={onClose} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </div>

            <div className={styles.items}>
              {items.length === 0 ? (
                <div className={styles.empty}>
                  <p>No services added yet.</p>
                  <p className={styles.emptySub}>Browse services and add what you need — we'll bundle it into a single quote via WhatsApp.</p>
                  <button onClick={onClose} className={styles.emptyLink}>Browse services →</button>
                </div>
              ) : items.map(it => (
                <div key={it.key} className={styles.item}>
                  <div className={styles.itemHead}>
                    <div>
                      <div className={styles.name}>{it.name}</div>
                      <div className={styles.chips}>
                        {it.level && <span>{levelLabel(it.level)}</span>}
                        {it.pages && <span>{it.pages} {it.unit.replace('per ', '')}{it.pages > 1 ? 's' : ''}</span>}
                        {it.urgency && <span>{urgencyLabel(it.urgency)}</span>}
                      </div>
                    </div>
                    <button className={styles.rmv} onClick={() => remove(it.key)}>Remove</button>
                  </div>
                  <div className={styles.priceRow}>
                    <span>From GH₵ {it.from} <em>{it.unit}</em></span>
                  </div>
                  {it.notes && <div className={styles.notes}>{it.notes}</div>}
                </div>
              ))}
            </div>

            {items.length > 0 && (
              <div className={styles.foot}>
                <p className={styles.footNote}>
                  We'll confirm your final quote on WhatsApp within a few minutes.
                  No payment until you approve the work scope.
                </p>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.checkout}>
                  Send request on WhatsApp →
                </a>
                <button className={styles.clearBtn} onClick={clear}>Clear basket</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
