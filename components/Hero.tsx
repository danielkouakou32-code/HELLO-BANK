
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-white overflow-hidden">
      {/* Éléments de fond décoratifs typiques du site réel */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#00adef]/5 skew-x-12 transform translate-x-20 hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col lg:flex-row items-center relative z-10">
        <div className="lg:w-1/2 text-center lg:text-left">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#d7f000] text-gray-900 text-[12px] font-black uppercase tracking-wider mb-8 shadow-sm">
            🎁 Jusqu'à 180€ offerts
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-8 leading-[1] tracking-tighter">
            Votre banque <br />
            <span className="text-[#00adef]">100% mobile.</span>
          </h1>
          <p className="text-xl font-bold text-gray-600 mb-10 max-w-lg leading-relaxed mx-auto lg:mx-0">
            Rejoignez Hello bank! et profitez de services bancaires complets avec une application notée 4,5/5.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start">
            <button className="bg-[#d7f000] text-gray-900 px-12 py-5 rounded-full font-black shadow-xl hover:bg-[#c5db00] transition-all transform hover:-translate-y-1 text-lg uppercase tracking-wide">
              Ouvrir un compte
            </button>
            <button className="bg-white text-gray-900 border-2 border-gray-200 px-12 py-5 rounded-full font-black hover:border-[#00adef] hover:text-[#00adef] transition-all text-lg uppercase tracking-wide">
              Voir nos offres
            </button>
          </div>
        </div>
        
        <div className="lg:w-1/2 mt-20 lg:mt-0 flex justify-center relative">
          {/* Illustration de l'application mobile fidèle à l'original */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#00adef] to-[#d7f000] rounded-[4rem] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            
            <div className="w-72 h-[580px] bg-[#1d1d1b] rounded-[3.5rem] p-3 shadow-3xl border-[10px] border-[#1d1d1b] relative overflow-hidden transform lg:rotate-3">
              <div className="w-full h-full bg-white rounded-[2.8rem] overflow-hidden flex flex-col">
                <div className="bg-[#00adef] p-8 text-white">
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-8 h-8 rounded-full bg-white/20"></div>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"/></svg>
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-1">Disponible</p>
                  <p className="text-3xl font-black">2 840,50 €</p>
                </div>
                <div className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-[#00adef]/10 rounded-xl flex items-center justify-center text-[#00adef]">
                        💳
                      </div>
                      <div>
                        <p className="text-xs font-black">Paiement CB</p>
                        <p className="text-[10px] text-gray-400 font-bold">Aujourd'hui, 14:20</p>
                      </div>
                    </div>
                    <p className="text-xs font-black text-red-500">- 42,00 €</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                        💰
                      </div>
                      <div>
                        <p className="text-xs font-black">Virement reçu</p>
                        <p className="text-[10px] text-gray-400 font-bold">Hier, 09:15</p>
                      </div>
                    </div>
                    <p className="text-xs font-black text-green-600">+ 1 250,00 €</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
