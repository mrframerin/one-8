import HeroScene from "@/components/HeroScene";
import HeroSection from "@/components/HeroSection";
import LegacySection from "@/components/LegacySection";
import TopoBackground from "@/components/TopoBackground";

export default function Page() {
  return (
    <>
      {/* Topo noise: fixed, full-page, persists across all sections */}
      <TopoBackground />
      {/* 3D shoe: page-level fixed canvas so it can scroll-animate from the
          hero center into the right column of the Legacy section. */}
      <HeroScene />
      <main className="relative">
        <HeroSection />
        <LegacySection />
      </main>
    </>
  );
}
