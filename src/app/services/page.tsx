// app/services/page.tsx
import ServicesHero from '@/src/components/sections/services/ServicesHero';
import AllServices from '@/src/components/sections/services/AllServices';
import ServiceProcess from '@/src/components/sections/services/ServiceProcess';

export default function Services() {
  return (
    <div className="pt-20">
      <ServicesHero />
      <AllServices />
      <ServiceProcess />
    </div>
  );
}