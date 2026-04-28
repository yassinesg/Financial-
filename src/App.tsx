import { Routes, Route, useLocation } from 'react-router-dom';
import Topbar from './components/layout/Topbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import CalculatorPage from './pages/CalculatorPage';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen font-sans bg-[#FDFDFB] flex flex-col">
      <Topbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/calculator/:id" element={<CalculatorPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

