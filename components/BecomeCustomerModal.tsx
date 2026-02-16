
import React from 'react';
import { storageService } from '../services/storageService';

interface BecomeCustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BecomeCustomerModal: React.FC<BecomeCustomerModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleSelection = (title: string) => {
    storageService.saveData('INTEREST', {
      offreChoisie: title,
      dateAction: new Date().toISOString()
    });
    alert(`Votre choix pour "${title}" a été enregistré dans la base de données.`);
    onClose();
  };

  const options = [
    {
      title: "Compte Individuel",
      description: "Pour gérer vos finances en solo avec les offres Hello One ou Hello Prime.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    },
    {
      title: "Compte Joint",
      description: "Partagez vos dépenses à deux avec deux cartes bancaires incluses.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: "Offre Professionnelle",
      description: "Hello Business : le compte et la carte pour les entrepreneurs et freelances.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-3xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tighter">Devenir client Hello bank!</h2>
              <p className="text-gray-500 font-bold mt-2">Choisissez votre type de compte pour commencer.</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {options.map((option, idx) => (
              <button 
                key={idx}
                onClick={() => handleSelection(option.title)}
                className="flex items-center p-6 text-left border-2 border-[#00adef] bg-[#00adef] text-white rounded-3xl hover:bg-[#009cd6] transition-all group shadow-md w-full"
              >
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mr-6 shadow-inner">
                  {option.icon}
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-black text-white">{option.title}</h3>
                  <p className="text-sm text-white/90 font-medium leading-relaxed mt-1">{option.description}</p>
                </div>
                <div className="ml-4 text-white">
                  <svg className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BecomeCustomerModal;
