import { useState } from 'react';
import Hero from '../sections/Hero';
import Categories from '../sections/Categories';
import PopularServices from '../sections/BestSellers';
import HowItWorks from '../sections/HowItWorks';
import WhyUs from '../sections/Promise';
import Testimonials from '../sections/About';
import CTA from '../sections/CTA';
import ServiceModal from '../components/ServiceModal';
import { basketApi } from '../hooks/useBasket';

export default function Home() {
  const [view, setView] = useState(null);
  const handleAdd = (s, opts) => basketApi.add(s, opts);

  return (
    <div className="page">
      <Hero />
      <Categories />
      <PopularServices onView={setView} onAdd={handleAdd} />
      <HowItWorks />
      <WhyUs />
      <Testimonials />
      <CTA />
      <ServiceModal service={view} onClose={() => setView(null)} onAdd={handleAdd} />
    </div>
  );
}
