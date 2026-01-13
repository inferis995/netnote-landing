import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Docs } from './pages/Docs';
import { Download } from './pages/Download';
import { ParticleBackground } from './components/ParticleBackground';
import { CustomCursor } from './components/CustomCursor';
import { useEffect } from 'react';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  // Scroll to top on route change
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  // Colors based on theme
  const bgClass = theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-white text-black';

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans selection:bg-white selection:text-black ${bgClass}`}>

      {/* Background & Effects */}
      <ParticleBackground theme={theme} />
      <CustomCursor theme={theme} />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Landing theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="/docs" element={<Docs theme={theme} />} />
        <Route path="/download" element={<Download theme={theme} />} />
      </Routes>

    </div>
  );
}

export default App;

