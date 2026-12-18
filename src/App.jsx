import { lazy, Suspense, useEffect, useState } from "react";
import { useThemeStore } from "#store/theme.js";
import { useLanguageStore } from "#store/language.js";
import { useWindowStore } from "#store/window.js";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { Navbar, Welcome, Dock, MobileView } from "#components";
import { Terminal, Safari, Finder, About, Archive, Text, Image, Contact } from "#windows";

const Resumen = lazy(() => import("#windows/Resumen.jsx"));

gsap.registerPlugin(Draggable);

const App = () => {
  const theme = useThemeStore((state) => state.theme);
  const language = useLanguageStore((state) => state.language);
  const isResumeOpen = useWindowStore((state) => state.windows.resume.isOpen);
  const closeTopWindow = useWindowStore((state) => state.closeTopWindow);

  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeTopWindow();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeTopWindow]);

  if (isMobile) {
    return <MobileView />;
  }

  return (
    <main>
      <video
        id="bg-video"
        className="bg-video"
        src="/images/FONDO.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />

      <Navbar />
      <Welcome />

      <Terminal />
      <Safari />
      {isResumeOpen && (
        <Suspense fallback={null}>
          <Resumen />
        </Suspense>
      )}
      <Finder />
      <About />
      <Archive />
      <Text />
      <Image />
      <Contact />

      <Dock />
    </main>
  );
};

export default App;
