
import React, { useState } from 'react';
import AdminDashboard from './AdminDashboard';

const Footer: React.FC = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleSecretClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount >= 3) {
      setIsAdminOpen(true);
      setClickCount(0);
    }
    // Reset après 2 secondes
    setTimeout(() => setClickCount(0), 2000);
  };

  return (
    <footer className="bg-[#1d1d1b] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1">
             <div className="bg-[#00adef] text-white p-2 rounded-lg font-black text-xl inline-flex flex-col items-center leading-none mb-6">
              <span>Hello</span>
              <span className="text-[10px] tracking-widest uppercase">bank!</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed pr-4 font-medium">
              Hello bank! est la marque commerciale de BNP Paribas pour ses activités de banque en ligne.
            </p>
          </div>
          <div>
            <h4 className="text-[#00adef] font-black text-sm uppercase tracking-widest mb-6">Offres</h4>
            <ul className="space-y-4 text-gray-400 text-sm font-bold">
              <li><a href="#" className="hover:text-white transition-colors">Hello One</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hello Prime</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Comptes joints</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hello Business</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[#00adef] font-black text-sm uppercase tracking-widest mb-6">Aide</h4>
            <ul className="space-y-4 text-gray-400 text-sm font-bold">
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Le Forum Hello</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Urgences</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[#00adef] font-black text-sm uppercase tracking-widest mb-6">Suivez-nous</h4>
            <div className="flex space-x-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#00adef] transition-all cursor-pointer">
                  <div className="w-5 h-5 bg-white/20 rounded-sm"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div 
          onClick={handleSecretClick}
          className="border-t border-white/5 pt-10 text-center text-[10px] text-gray-500 uppercase tracking-widest font-black leading-loose cursor-help select-none"
        >
          © 2024 Hello bank! • Groupe BNP Paribas • La banque mobile, mais pas que.
        </div>
      </div>

      <AdminDashboard 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
      />
    </footer>
  );
};

export default Footer;
