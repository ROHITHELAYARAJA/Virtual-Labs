import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { HeroObjectives } from "@/components/vlab/hero-objectives";
import { VsbLabGallery } from "@/components/vlab/vsb-lab-gallery";
import { BroadAreasGrid } from "@/components/vlab/broad-areas-grid";
import { AnnouncementsSection } from "@/components/vlab/announcements-section";

export const metadata = {
  title: "Virtual Laboratories | Department of AI & Data Science — V.S.B. Engineering College",
  description:
    "Interactive virtual laboratory platform for the Department of Artificial Intelligence & Data Science, V.S.B. Engineering College.",
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <HeroObjectives />
        <VsbLabGallery />
        <BroadAreasGrid />
        <AnnouncementsSection />
      </main>
      <Footer />
    </div>
  );
}
