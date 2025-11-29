// app/laboratory/page.tsx
import LaboratoryHero from '@/src/components/sections/laboratory/LaboratoryHero';
import EquipmentShowcase from '@/src/components/sections/laboratory/EquipmentShowcase';
import LabCapabilities from '@/src/components/sections/laboratory/LabCapabilities';

export default function Laboratory() {
  return (
    <div className="pt-20">
      <LaboratoryHero />
      <LabCapabilities />
      <EquipmentShowcase />
    </div>
  );
}