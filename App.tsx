
import React, { useState } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureGrid from './components/FeatureGrid';
import Footer from './components/Footer';
import AiAssistant from './components/AiAssistant';
import LoginModal from './components/LoginModal';
import BecomeCustomerModal from './components/BecomeCustomerModal';
import RecruitmentModal from './components/RecruitmentModal';

const App: React.FC = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isBecomeCustomerModalOpen, setIsBecomeCustomerModalOpen] = useState(false);
  const [isRecruitmentModalOpen, setIsRecruitmentModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-[#00adef]/20 selection:text-[#00adef]">
      <Header 
        onLoginClick={() => setIsLoginModalOpen(true)} 
        onBecomeCustomerClick={() => setIsBecomeCustomerModalOpen(true)}
        onRecruitmentClick={() => setIsRecruitmentModalOpen(true)}
      />
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <section className="mb-24">
            <div className="flex items-center space-x-6 mb-16">
              <h2 className="text-4xl font-black text-gray-900 tracking-tighter">Votre futur, maintenant.</h2>
              <div className="h-1 flex-grow bg-gray-100 rounded-full"></div>
            </div>
            <FeatureGrid />
          </section>

          <section className="bg-gradient-to-r from-[#00adef] to-[#0089bd] rounded-[4rem] p-12 md:p-20 text-white shadow-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-white/10 rounded-full blur-[100px]"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
              <div className="md:w-2/3 mb-10 md:mb-0">
                <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight tracking-tighter">Un projet en vue ? <br/>Hello! On est là.</h3>
                <p className="text-xl opacity-90 font-bold leading-relaxed max-w-xl">
                  Prêt travaux, auto ou perso : obtenez une réponse de principe immédiate pour financer vos envies, en quelques clics.
                </p>
              </div>
              <button className="bg-[#d7f000] text-gray-900 px-12 py-6 rounded-full font-black shadow-2xl hover:bg-[#c5db00] transition-all transform hover:scale-105 active:scale-95 text-xl uppercase tracking-wider">
                Simuler mon prêt
              </button>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <AiAssistant />
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
      <BecomeCustomerModal 
        isOpen={isBecomeCustomerModalOpen}
        onClose={() => setIsBecomeCustomerModalOpen(false)}
      />
      <RecruitmentModal
        isOpen={isRecruitmentModalOpen}
        onClose={() => setIsRecruitmentModalOpen(false)}
      />
    </div>
  );
};

export default App;
