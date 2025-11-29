// app/team/page.tsx
import TeamHero from '@/src/components/sections/team/TeamHero';
import CEOProfile from '@/src/components/sections/team/CEOProfile';
import TeamMembers from '@/src/components/sections/team/TeamMembers';

export default function Team() {
  return (
    <div className="pt-20">
      <TeamHero />
      <CEOProfile />
      <TeamMembers />
    </div>
  );
}