import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import DownloadPage from './pages/DownloadPage';
import AboutPage from './pages/AboutPage';
import FaqPage from './pages/FaqPage';

export default function App() {
  const [activePage, setActivePage] = useState('overview');

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Preloader />

      <Navbar activePage={activePage} onNavigate={setActivePage} />

      <main className="flex-1 bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            {activePage === 'overview' && <HomePage onNavigate={setActivePage} />}
            {activePage === 'features' && <FeaturesPage />}
            {activePage === 'download' && <DownloadPage />}
            {activePage === 'about' && <AboutPage />}
            {activePage === 'faq' && <FaqPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={setActivePage} />
    </div>
  );
}
