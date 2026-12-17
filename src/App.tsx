import { MotionConfig } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { PORTFOLIO_CONFIG } from "./config/portfolio.config";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { ScrollProgressBar } from "./components/layout/ScrollProgressBar";
import { Toast } from "./components/ui/Toast";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Services } from "./sections/Services";
import { Skills } from "./sections/Skills";

export function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.title = PORTFOLIO_CONFIG.meta.siteTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", PORTFOLIO_CONFIG.meta.siteDescription);
    }
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090D16] text-slate-100">
        <ScrollProgressBar />
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Projects />
          <Skills />
          <Experience />
          <Contact onNotify={showToast} />
        </main>
        <Footer />
        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}

export default App;
