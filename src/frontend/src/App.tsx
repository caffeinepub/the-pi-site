import { Menu, Music, X } from "lucide-react";
import { ThemeProvider } from "next-themes";
import { useEffect, useRef, useState } from "react";
import AboutSection from "./components/AboutSection";
import ArtSection from "./components/ArtSection";
import ExplorerSection from "./components/ExplorerSection";
import Footer from "./components/Footer";
import GamesSection from "./components/GamesSection";
import HeroSection from "./components/HeroSection";
import MonteCarloSection from "./components/MonteCarloSection";
import PiDaySection from "./components/PiDaySection";
import RaspberrySection from "./components/RaspberrySection";
import Sidebar from "./components/Sidebar";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const observerRef = useRef<IntersectionObserver | null>(null);

  const navLinks = [
    { id: "about", label: "About Pi" },
    { id: "piday", label: "Pi Day" },
    { id: "raspberry", label: "Raspberry Pi" },
    { id: "art", label: "Pi Art" },
    { id: "symphony", label: "Pi Symphony", icon: "music" },
    { id: "explorer", label: "Pi Explorer" },
    { id: "montecarlo", label: "Simulation" },
    { id: "games", label: "Games" },
  ];

  useEffect(() => {
    const sectionIds = [
      "about",
      "piday",
      "raspberry",
      "art",
      "symphony",
      "explorer",
      "montecarlo",
      "games",
    ];
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.3 },
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observerRef.current.observe(el);
    }
    return () => observerRef.current?.disconnect();
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark">
      <div className="flex min-h-screen bg-background">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex sidebar-bg w-[240px] xl:w-[260px] fixed left-0 top-0 h-screen flex-col z-40 flex-shrink-0">
          <Sidebar
            navLinks={navLinks}
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            onClose={closeMobileMenu}
          />
        </aside>

        {/* Mobile overlay sidebar */}
        {mobileMenuOpen && (
          // biome-ignore lint/a11y/useKeyWithClickEvents: overlay backdrop dismiss
          <div
            role="presentation"
            className="fixed inset-0 z-50 md:hidden"
            onClick={closeMobileMenu}
          >
            <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
            <dialog
              open
              aria-label="Navigation menu"
              className="absolute left-0 top-0 h-full w-[280px] sidebar-bg flex flex-col m-0 p-0 border-0 max-h-full max-w-full"
            >
              <div className="flex justify-end p-4">
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  className="text-white/70 hover:text-white p-1"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>
              <Sidebar
                navLinks={navLinks}
                activeSection={activeSection}
                onSectionChange={(id) => {
                  setActiveSection(id);
                  closeMobileMenu();
                }}
                onClose={closeMobileMenu}
              />
            </dialog>
          </div>
        )}

        {/* Main content */}
        <div className="flex-1 flex flex-col md:ml-[240px] xl:ml-[260px]">
          {/* Mobile top bar */}
          <header className="md:hidden sticky top-0 z-30 bg-sidebar flex items-center justify-between px-4 py-3 shadow">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-primary">π</span>
              <span className="text-white font-bold text-lg">The Pi Site</span>
            </div>
            <button
              type="button"
              data-ocid="nav.open_modal_button"
              onClick={() => setMobileMenuOpen(true)}
              className="text-white p-1"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </header>

          {/* Page sections */}
          <main className="flex-1 px-6 md:px-8 xl:px-10 py-8">
            <HeroSection />

            <section id="about" className="section-fade mt-16">
              <AboutSection />
            </section>

            <section id="piday" className="section-fade mt-20">
              <PiDaySection />
            </section>

            <section id="raspberry" className="section-fade mt-20">
              <RaspberrySection />
            </section>

            <section id="art" className="section-fade mt-20">
              <ArtSection />
            </section>

            <section id="symphony" className="section-fade mt-20">
              {/* Symphony is embedded inside ArtSection as the bottom panel.
                  This anchor is just for nav scrolling. */}
              <div className="hidden" aria-hidden="true" />
            </section>

            <section id="explorer" className="section-fade mt-20">
              <ExplorerSection />
            </section>

            <section id="montecarlo" className="section-fade mt-20">
              <MonteCarloSection />
            </section>

            <section id="games" className="section-fade mt-20 mb-16">
              <GamesSection />
            </section>
          </main>

          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
}
