import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import MatchSection from '@/components/MatchSection';
import MapsSection from '@/components/MapsSection';
import BackpackSection from '@/components/BackpackSection';
import FinalSection from '@/components/FinalSection';

function App() {
  useEffect(() => {
    document.documentElement.classList.add('js');
    return () => document.documentElement.classList.remove('js');
  }, []);

  return (
    <div className="site-shell">
      <Header />
      <main>
        <Hero />
        <MatchSection />
        <MapsSection />
        <BackpackSection />
        <FinalSection />
      </main>
    </div>
  );
}

export default App;
