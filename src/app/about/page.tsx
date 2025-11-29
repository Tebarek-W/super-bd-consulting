// app/about/page.tsx
import CompanyOverview from '@/src/components/sections/about/CompanyOverview';
import MissionVision from '@/src/components/sections/about/MissionVision';
import LabCapabilities from '@/src/components/sections/about/LabCapabilities';
import OrganizationalStructure from '@/src/components/sections/about/OrganizationalStructure';

export default function About() {
  return (
    <div className="pt-20">
      <CompanyOverview />
      <MissionVision />
      <LabCapabilities />
      <OrganizationalStructure />
    </div>
  );
}