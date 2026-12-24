import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { FlightStrip } from "@/components/FlightStrip";
import { MissionSection } from "@/components/MissionSection";
import { DestinationsSection } from "@/components/DestinationsSection";
import { SpacecraftSection } from "@/components/SpacecraftSection";
import { ExpeditionsSection } from "@/components/ExpeditionsSection";
import { Footer } from "@/components/Footer";
import { ReservationModal } from "@/components/ReservationModal";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <FlightStrip />
        <MissionSection />
        <DestinationsSection />
        <SpacecraftSection />
        <ExpeditionsSection />
      </main>
      <Footer />
      <ReservationModal />
    </div>
  );
}
