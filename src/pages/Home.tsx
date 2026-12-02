import { HeroSection } from '@/sections/HeroSection';
import { SystemsSection } from '@/sections/SystemsSection';
import { ExperienceSection } from '@/sections/ExperienceSection';
import { SkillsCredentialsSection } from '@/sections/SkillsCredentialsSection';
import { AboutContactSection } from '@/sections/AboutContactSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <SystemsSection />
      <ExperienceSection />
      <SkillsCredentialsSection />
      <AboutContactSection />
    </main>
  );
}
