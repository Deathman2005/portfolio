import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import ExperienceMinimal from "@/components/ExperienceMinimal";
import PlatformStats from "@/components/PlatformStats";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white">
      <ScrollyCanvas />
      <Skills />
      <Projects />
      <ExperienceMinimal />
      <PlatformStats />
      <Footer />
    </main>
  );
}
