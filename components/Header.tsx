
import React from 'react';

interface HeaderProps {
  onLoginClick: () => void;
  onBecomeCustomerClick: () => void;
  onRecruitmentClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLoginClick, onBecomeCustomerClick, onRecruitmentClick }) => {
  return (
    <div className="sticky top-0 z-50">
      <header className="bg-[#00adef] text-white shadow-lg">
        <div className="border-b border-white/10 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center text-[10px] font-black uppercase tracking-widest opacity-90">
            <div className="flex space-x-6">
              <a href="#" className="hover:text-[#d7f000] transition-colors">Aide & Urgence</a>
              <a href="#" className="hover:text-[#d7f000] transition-colors">Nous contacter</a>
              <a href="#" className="hover:text-[#d7f000] transition-colors">Tarifs</a>
            </div>
            <div className="flex space-x-6">
              <button 
                onClick={onRecruitmentClick}
                className="hover:text-[#d7f000] transition-colors uppercase"
              >
                Recrutement
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4 cursor-pointer group" onClick={() => window.location.reload()}>
            <div className="bg-white text-[#00adef] p-2 rounded-xl font-black text-xl flex flex-col items-center justify-center leading-none shadow-md group-hover:scale-105 transition-transform">
              <span>Hello</span>
              <span className="text-[10px] tracking-widest uppercase">bank!</span>
            </div>
            <div className="hidden lg:block w-px h-8 bg-white/20 mx-2"></div>
            <span className="hidden lg:block text-[11px] font-black uppercase tracking-[0.2em] opacity-80">La banque mobile</span>
          </div>

          <div className="hidden lg:flex items-center space-x-8 text-[12px] font-black uppercase tracking-widest">
            <a href="#" className="hover:text-[#d7f000] transition-colors relative py-1 group">
              Comptes & Cartes
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d7f000] transition-all group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-[#d7f000] transition-colors relative py-1 group">
              Crédits
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d7f000] transition-all group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-[#d7f000] transition-colors relative py-1 group">
              Épargne
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d7f000] transition-all group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-[#d7f000] transition-colors relative py-1 group">
              Assurance
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d7f000] transition-all group-hover:w-full"></span>
            </a>
          </div>

          <div className="flex items-center space-x-3">
            <button 
              onClick={onBecomeCustomerClick}
              className="hidden sm:block bg-[#e60028] text-white px-6 py-3 rounded-full text-[11px] font-black hover:bg-[#c50020] transition-all active:scale-95 uppercase tracking-widest shadow-lg border border-white/10"
            >
              DEVENIR CLIENT
            </button>
            
            <button 
              onClick={onLoginClick}
              className="flex items-center space-x-2 bg-white text-[#00adef] px-5 py-3 rounded-full hover:bg-gray-50 transition-all active:scale-95 group shadow-lg"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <span className="text-[11px] font-black uppercase tracking-widest">Se connecter</span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
