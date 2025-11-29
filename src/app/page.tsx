// app/page.tsx
import Hero from '../components/sections/Hero';
import ServicesOverview from '../components/sections/ServicesOverview';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Certifications from '../components/sections/Certifications';
import IndustriesServed from '../components/sections/IndustriesServed';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import CTASection from '../components/sections/CTASection';

export default function Home() {
  return (
    <div>
      <Hero />
      <ServicesOverview />
      <WhyChooseUs />
      <Certifications />
      <IndustriesServed />
      <FeaturedProjects />
      <CTASection />
    </div>
  );
}