import { HashRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { SobrePage } from './pages/SobrePage';
import { EquipePage } from './pages/EquipePage';
import { ContatoPage } from './pages/ContatoPage';
import { HorariosPage } from './pages/HorariosPage';
import { ComoChegarPage } from './pages/ComoChegarPage';
import { PoliticaPrivacidadePage } from './pages/PoliticaPrivacidadePage';
import { TermosUsoPage } from './pages/TermosUsoPage';
import { ServicoPage } from './pages/ServicoPage';
import { WhatsAppIcon } from './components/Icons';
import { motion } from 'framer-motion';

function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/5511999999999"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#1da851] rounded-full flex items-center justify-center shadow-lg shadow-black/20 hover:shadow-xl hover:scale-105 transition-all duration-300 group"
      aria-label="WhatsApp"
    >
      <WhatsAppIcon size={26} className="text-white" />
      <span className="absolute right-full mr-3 bg-white text-dark text-xs font-medium px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Fale conosco
      </span>
    </motion.a>
  );
}

export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-white antialiased">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sobre" element={<SobrePage />} />
          <Route path="/equipe" element={<EquipePage />} />
          <Route path="/contato" element={<ContatoPage />} />
          <Route path="/horarios" element={<HorariosPage />} />
          <Route path="/como-chegar" element={<ComoChegarPage />} />
          <Route path="/politica-de-privacidade" element={<PoliticaPrivacidadePage />} />
          <Route path="/termos-de-uso" element={<TermosUsoPage />} />
          <Route path="/servicos/:id" element={<ServicoPage />} />
        </Routes>
        <Footer />
        <WhatsAppButton />
      </div>
    </HashRouter>
  );
}
