import type { ReactNode } from 'react';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import { LIST_CONTACTS } from './constants/contacts';
import { LIST_JOURNEY } from './constants/journey';
import { LIST_NAV } from './constants/navigation';
import { ABOUT_CONFIG, FOOTER_CONFIG, HEADER_CONFIG, HERO_CONFIG } from './constants/profile';
import { LIST_PROJECTS } from './constants/projects';
import { LIST_SKILLS } from './constants/skills';
import AboutSection from './sections/AboutSection';
import ContactSection from './sections/ContactSection';
import JourneySection from './sections/JourneySection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';

export default function App(): ReactNode {
  return (
    <>
      <ScrollProgress />
      <Header {...HEADER_CONFIG} links={LIST_NAV} />
      <main>
        <Hero {...HERO_CONFIG} />
        <AboutSection {...ABOUT_CONFIG} />
        <JourneySection groups={LIST_JOURNEY} />
        <SkillsSection skills={LIST_SKILLS} />
        <ProjectsSection projects={LIST_PROJECTS} />
        <ContactSection contacts={LIST_CONTACTS} />
      </main>
      <Footer {...FOOTER_CONFIG} />
    </>
  );
}
