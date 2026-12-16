import { Header } from '@/components/site/Header';
import { Hero } from '@/components/site/Hero';
import { CaseStudies } from '@/components/site/CaseStudies';
import { AgentLab } from '@/components/site/AgentLab';
import { Notes, Experience, MoreProjects, SkillsEducation, Contact } from '@/components/site/Sections';
import { JobMatch } from '@/components/site/JobMatch';
import { AgentWidget } from '@/components/site/AgentWidget';

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main>
      <Hero />
      <CaseStudies />
      <AgentLab />
      <JobMatch />
      <Notes />
      <Experience />
      <MoreProjects />
      <SkillsEducation />
    </main>
    <Contact />
    <AgentWidget />
  </div>
);

export default Index;
