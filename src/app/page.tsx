import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CatalogSection from "@/components/CatalogSection";
import PackagesSection from "@/components/PackagesSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CatalogSection />
        <PackagesSection />
      </main>
      <Footer />
    </div>
  );
}
