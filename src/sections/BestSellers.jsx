import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import { getPopular } from '../data/services';
import styles from './BestSellers.module.css';

export default function PopularServices({ onView, onAdd }) {
  const services = getPopular();
  return (
    <section className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={styles.head}>
          <div>
            <span className="eyebrow">Most requested</span>
            <h2 className={styles.title}>What students order most.</h2>
          </div>
          <Link to="/services" className={styles.all}>All services →</Link>
        </div>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} onView={onView} onAdd={onAdd} />
          ))}
        </div>
      </div>
    </section>
  );
}
