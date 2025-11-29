// app/testimonials/page.tsx
import TestimonialsHero from '@/src/components/sections/testimonials/TestimonialsHero';
import TestimonialsGrid from '@/src/components/sections/testimonials/TestimonialsGrid';

export default function Testimonials() {
  return (
    <div className="pt-20">
      <TestimonialsHero />
      <TestimonialsGrid />
    </div>
  );
}