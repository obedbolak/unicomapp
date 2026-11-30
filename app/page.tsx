import HeroSection from "@/components/HeroSection";
import HomePageEffects from "@/components/HomePageEffects";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import TrainingSection from "@/components/TrainingSection";
import ClosingBrandVideo from "@/components/ClosingBrandVideo";
import {
  ClientWorkProof,
  HowWeWork,
  ProjectCallToAction,
  ServicesOverview,
} from "@/components/HomePageSections";
import FAQSection from "@/components/FAQSection";
import { getCourses } from "@/lib/data/catalog";

export const dynamic = "force-dynamic";

export default async function Page() {
  const courses = await getCourses();

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <HomePageEffects />
      <HeroSection />
      <ServicesOverview />
      <ProjectsCarousel />
      <ClientWorkProof />
      <HowWeWork />
      <TrainingSection courses={courses} />
      <FAQSection />
      <ProjectCallToAction />
      <ClosingBrandVideo />
    </main>
  );
}
