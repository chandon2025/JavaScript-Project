import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CaseStudyPage } from './pages/CaseStudyPage';

const AppShell: React.FC = () => {
  const location = useLocation();
  const [preloaderDone, setPreloaderDone] = useState(false);

  const isDarkPage = location.pathname === '/contact';
  const isHeroDark = location.pathname === '/' || isDarkPage;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (isDarkPage) {
      document.body.classList.add('theme-dark-body');
    } else {
      document.body.classList.remove('theme-dark-body');
    }

    const titles: Record<string, string> = {
      '/': 'Chandon Kumar • Freelance Designer & Developer',
      '/work': 'Work - Chandon Kumar',
      '/about': 'About - Chandon Kumar',
      '/contact': 'Contact - Chandon Kumar',
    };
    document.title = titles[location.pathname] || 'Chandon Kumar • Portfolio';
  }, [location.pathname, isDarkPage]);

  return (
    <main className={`main${isDarkPage ? ' theme-dark' : ''}`} id={preloaderDone ? 'ready' : 'loading'}>
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}
      <Navbar theme={isHeroDark ? 'dark' : 'light'} />
      <div className="main-wrap" data-scroll-container>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
    </main>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
