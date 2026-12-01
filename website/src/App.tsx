import { Contact } from "./components/Contact";
import { Coverage } from "./components/Coverage";
import { Download } from "./components/Download";
import { Faq } from "./components/Faq";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { MobileDock } from "./components/MobileDock";
import { Navbar } from "./components/Navbar";
import { Packages } from "./components/Packages";
import { Partners } from "./components/Partners";
import { Press } from "./components/Press";
import { ProblemSolution } from "./components/ProblemSolution";
import { Reviews } from "./components/Reviews";
import { About } from "./components/Team";
import { WeeklyMenu } from "./components/WeeklyMenu";
import { useRevealAll } from "./hooks/useReveal";

export function App() {
  useRevealAll();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WeeklyMenu />
        <Coverage />
        <Partners />
        <ProblemSolution />
        <HowItWorks />
        <Features />
        <Packages />
        <Reviews />
        <Press />
        <About />
        <Faq />
        <Contact />
        <Download />
      </main>
      <Footer />
      <MobileDock />
    </>
  );
}
