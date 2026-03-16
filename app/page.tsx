import TopNav from "@/components/TopNav";
import Sidebar from "@/components/Sidebar";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <TopNav />
      <div className="flex min-h-[calc(100vh-52px)]">
        <Sidebar />
        <main className="flex-1 p-8 max-w-[900px]">
          <HeroSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>
        {/* Right area - placeholder for future isometric illustration */}
        <aside className="w-[300px] flex-shrink-0 p-8 flex items-start justify-center max-[1100px]:hidden">
          <div className="w-[260px] h-[350px] border-2 border-dashed border-[#c0b89a] rounded-xl flex flex-col items-center justify-center text-[#a09880] text-[13px] text-center p-5 bg-white/30">
            <span className="text-2xl mb-2">🎨</span>
            <span>Isometric illustration</span>
            <span>goes here later</span>
          </div>
        </aside>
      </div>
    </>
  );
}
