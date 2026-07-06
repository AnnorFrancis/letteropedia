import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '../data/services';
import styles from './Contact.module.css';

const REASONS = [
  { id: 'quote',       label: 'Get a quote' },
  { id: 'urgent',      label: 'Urgent deadline' },
  { id: 'revision',    label: 'Revision request' },
  { id: 'partnership', label: 'Partnership' },
  { id: 'other',       label: 'Something else' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', reason: 'quote', service: '', deadline: '', message: '' });
  const [status, setStatus] = useState('idle');

  useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  const submit = (e) => {
    e.preventDefault();
    setStatus('sent');
    setTimeout(() => {
      setStatus('idle');
      setForm({ name: '', email: '', phone: '', reason: 'quote', service: '', deadline: '', message: '' });
    }, 3200);
  };

  const update = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const whatsappHref = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent('Hi Letteropedia — I need help.')}`;

  return (
    <div className="page">
      <section className={styles.hero}>
        <div className="container">
          <span className="eyebrow">Contact</span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={styles.title}
          >
            Talk to us — we<br/>reply <em>fast.</em>
          </motion.h1>
          <p className={styles.lede}>
            WhatsApp is the fastest way — a real person replies in minutes.
            Or fill out the form and we'll get back to you within a few hours.
          </p>
        </div>
      </section>

      <section className={styles.main}>
        <div className="container">
          <div className={styles.grid}>
            <motion.form
              onSubmit={submit}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={styles.form}
            >
              <div className={styles.grid2}>
                <label className={styles.field}>
                  <span>Name</span>
                  <input type="text" required value={form.name} onChange={update('name')} placeholder="Your name" />
                </label>
                <label className={styles.field}>
                  <span>Email</span>
                  <input type="email" required value={form.email} onChange={update('email')} placeholder="you@example.com" />
                </label>
              </div>
              <div className={styles.grid2}>
                <label className={styles.field}>
                  <span>Phone / WhatsApp</span>
                  <input type="tel" value={form.phone} onChange={update('phone')} placeholder="+233 55 ..." />
                </label>
                <label className={styles.field}>
                  <span>Deadline (optional)</span>
                  <input type="text" value={form.deadline} onChange={update('deadline')} placeholder="e.g. Friday, 5pm" />
                </label>
              </div>
              <label className={styles.field}>
                <span>Service needed</span>
                <input type="text" value={form.service} onChange={update('service')} placeholder="e.g. Research paper, 8 pages, APA" />
              </label>

              <div className={styles.reasons}>
                <span className={styles.reasonLabel}>What can we help with?</span>
                <div className={styles.chips}>
                  {REASONS.map(r => (
                    <button key={r.id} type="button"
                      onClick={() => setForm(f => ({ ...f, reason: r.id }))}
                      className={`${styles.chip} ${form.reason === r.id ? styles.chipOn : ''}`}
                    >{r.label}</button>
                  ))}
                </div>
              </div>

              <label className={styles.field}>
                <span>Message</span>
                <textarea rows="6" required value={form.message} onChange={update('message')}
                  placeholder="Tell us about your assignment — prompt, word count, referencing style, or anything else useful." />
              </label>

              <button type="submit" className={styles.submit}>
                {status === 'sent' ? 'Message received — we\'ll reply shortly' : 'Send message'}
              </button>
            </motion.form>

            <aside className={styles.aside}>
              <div className={styles.waCard}>
                <div className={styles.waIcon}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.885 3.488"/></svg>
                </div>
                <h4>Chat on WhatsApp</h4>
                <p>The fastest way — real person, real answers, right now.</p>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.waBtn}>Start a chat →</a>
              </div>

              <div className={styles.block}>
                <span className="eyebrow">Call us</span>
                {BRAND.phones.map(p => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className={styles.big}>{p}</a>
                ))}
              </div>

              <div className={styles.block}>
                <span className="eyebrow">Email</span>
                <a href={`mailto:${BRAND.email}`} className={styles.email}>{BRAND.email}</a>
              </div>

              <div className={styles.block}>
                <span className="eyebrow">Follow</span>
                <div className={styles.social}>
                  <a href={`https://instagram.com/${BRAND.socials.instagram}`} target="_blank" rel="noopener noreferrer">Instagram — <em>@{BRAND.socials.instagram}</em></a>
                  <a href={`https://tiktok.com/@${BRAND.socials.tiktok}`} target="_blank" rel="noopener noreferrer">TikTok — <em>@{BRAND.socials.tiktok}</em></a>
                  <a href={`https://facebook.com/${BRAND.socials.facebook}`} target="_blank" rel="noopener noreferrer">Facebook — <em>{BRAND.socials.facebook}</em></a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
