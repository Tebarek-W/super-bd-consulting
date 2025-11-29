// app/projects/page.tsx
import ProjectsHero from '@/src/components/sections/projects/ProjectsHero';
import ProjectsShowcase from '@/src/components/sections/projects/ProjectsShowcase';
import ProjectsByCategory from '@/src/components/sections/projects/ProjectsByCategory';

export default function Projects() {
  return (
    <div className="pt-20">
      <ProjectsHero />
      <ProjectsByCategory />
      <ProjectsShowcase />
    </div>
  );
}