// app/contact/page.tsx
import ContactHero from '@/src/components/sections/contact/ContactHero';
import ContactInfo from '@/src/components/sections/contact/ContactInfo';
import ContactForm from '@/src/components/sections/contact/ContactForm';
import MapSection from '@/src/components/sections/contact/MapSection';

export default function Contact() {
  return (
    <div className="pt-20">
      <ContactHero />
      <ContactInfo />
      <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-12 section-padding">
        <ContactForm />
        <MapSection />
      </div>
    </div>
  );
}