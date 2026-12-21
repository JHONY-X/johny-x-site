import { CommandCenterShell } from "@/components/CommandCenterShell";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { ProjectsSection } from "@/components/ProjectsSection";
import { GitHubActivity } from "@/components/GitHubActivity";
import { ResearchSection } from "@/components/ResearchSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { LearningJourney } from "@/components/LearningJourney";
import { CertificationsSection } from "@/components/CertificationsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080b0a] text-[#f1f5f2]">
      <CommandCenterShell>
        <About />
        <Skills />
        <ProjectsSection />
        <GitHubActivity />
        <ResearchSection />
        <ExperienceSection />
        <LearningJourney />
        <CertificationsSection />
        <ContactSection />
      </CommandCenterShell>
      <Footer />
    </div>
  );
}
