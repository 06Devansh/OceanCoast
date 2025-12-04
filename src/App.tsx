import React, { useState } from 'react';
import './index.css'
import { Navigation } from './Components/Navigation/Navigation';
import { Hero } from './Components/Hero/Hero';
import { EventScheduler } from './Components/EventScheduler/EventScheduler';
import { VolunteerHub } from './Components/VolunteerHub/VolunteerHub';
import { WasteTrack } from './Components/WasteTrack/WasteTrack';
import { ContentCraft } from './Components/ContentCraft/ContentCraft';
import { ImpactVision } from './Components/ImpactVision/ImpactVision';
import { EduEngage } from './Components/EduEngage/EduEngage';
import { AboutUs } from './Components/AboutUs/AboutUs';

export type Section = 'home' | 'events' | 'volunteers' | 'waste' | 'content' | 'impact' | 'chat' | 'about';

function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Hero onNavigate={setActiveSection} />;
      case 'events':
        return <EventScheduler />;
      case 'volunteers':
        return <VolunteerHub />;
      case 'waste':
        return <WasteTrack />;
      case 'content':
        return <ContentCraft />;
      case 'impact':
        return <ImpactVision />;
      case 'chat':
        return <EduEngage />;
      case 'about':
        return <AboutUs />;
      default:
        return <Hero onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">
      <Navigation activeSection={activeSection} onNavigate={setActiveSection} />
      <main className="pt-20">
        {renderSection()}
      </main>
    </div>
  );
}

export default App;