import { MotionConfig } from 'framer-motion';
import { ShaderBackground } from './components/background/ShaderBackground';
import { Navbar } from './components/layout/Navbar';
import { AboutBento } from './components/sections/AboutBento';
import { AchievementsCreator } from './components/sections/AchievementsCreator';
import { ContactFooter } from './components/sections/ContactFooter';
import { FlagshipProjects } from './components/sections/FlagshipProjects';
import { Hero } from './components/sections/Hero';
import { JourneyTimeline } from './components/sections/JourneyTimeline';
import { SkillsMatrix } from './components/sections/SkillsMatrix';
import { CommandPalette } from './components/ui/CommandPalette';
import { CustomCursor } from './components/ui/CustomCursor';
import { Preloader } from './components/ui/Preloader';
import { SmoothScroll } from './components/ui/SmoothScroll';
import { ToastContainer } from './components/ui/ToastContainer';
import { PortfolioUIProvider } from './context/ThemeContext';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioUIProvider>
        <SmoothScroll>
          <div className="relative isolate min-h-screen text-zinc-100 selection:bg-accent/30 selection:text-white">
            {/* Persistent Live WebGL Fluid Aurora & Architectural Grid */}
            <ShaderBackground />

            {/* Entrance Curtain & Interactive Chrome */}
            <Preloader />
            <CustomCursor />
            <CommandPalette />
            <ToastContainer />

            {/* Sticky Glass Dock Navigation & Telemetry */}
            <Navbar />

            {/* Main Narrative Flow */}
            <main className="relative z-10">
              <Hero />
              <AboutBento />
              <FlagshipProjects />
              <SkillsMatrix />
              <JourneyTimeline />
              <AchievementsCreator />
            </main>

            <div className="relative z-10">
              <ContactFooter />
            </div>
          </div>
        </SmoothScroll>
      </PortfolioUIProvider>
    </MotionConfig>
  );
}

export default App;
