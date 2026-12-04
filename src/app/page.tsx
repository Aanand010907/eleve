import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { AcademySection } from "@/components/sections/AcademySection";
import { ClosingAppointmentSection } from "@/components/sections/ClosingAppointmentSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ExperienceSection />
      <AcademySection />
      <ClosingAppointmentSection />
    </>
  );
}
