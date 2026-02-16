
import React, { useState } from 'react';
import { storageService } from '../services/storageService';
import { getBankingAdvice } from '../services/geminiService';

interface RecruitmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RecruitmentModal: React.FC<RecruitmentModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [suggestedJob, setSuggestedJob] = useState('');
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    motivation: '',
    cvName: ''
  });

  if (!isOpen) return null;

  const handleJobSuggestion = async () => {
    setLoading(true);
    // Utilisation de Gemini pour suggérer un poste
    const prompt = "Suggère un titre de poste précis et attrayant chez Hello bank! pour quelqu'un qui veut rejoindre une banque mobile innovante. Donne juste le titre du poste.";
    const suggestion = await getBankingAdvice(prompt);
    setSuggestedJob(suggestion.replace('Hello!', '').trim());
    setLoading(false);
    setStep(2);
  };

  const handleSubmit = () => {
    storageService.saveData('INTEREST', {
      type: 'RECRUITMENT_APPLICATION',
      job: suggestedJob,
      candidate: `${formData.prenom} ${formData.nom}`,
      email: formData.email,
      phone: formData.telephone,
      motivation: formData.motivation,
      cvAttached: formData.cvName ? 'Yes' : 'No'
    });
    setStep(4);
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-[#1d1d1b]/80 backdrop-blur-lg p-4">
      <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-3xl overflow-hidden animate-in zoom-in-95 duration-300">
        
        <div className="bg-[#00adef] p-10 text-white relative">
          <h2 className="text-3xl font-black tracking-tighter">Rejoignez la Hello Team</h2>
          <p className="text-white/80 font-bold mt-2 uppercase text-xs tracking-widest">Carrières & Opportunités</p>
          <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-white/10 rounded-full transition-colors">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-10 min-h-[400px]">
          {step === 1 && (
            <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="w-20 h-20 bg-blue-50 text-[#00adef] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-gray-900 leading-tight">Prêt à transformer la banque ?</h3>
              <p className="text-gray-500 font-medium max-w-md mx-auto">
                Notre intelligence artificielle va analyser les besoins actuels de nos équipes pour vous suggérer un poste sur mesure.
              </p>
              <button 
                onClick={handleJobSuggestion}
                disabled={loading}
                className="bg-[#d7f000] text-gray-900 px-10 py-5 rounded-full font-black shadow-xl hover:bg-[#c5db00] transition-all active:scale-95 flex items-center justify-center mx-auto"
              >
                {loading ? (
                  <div className="w-6 h-6 border-4 border-gray-900/20 border-t-gray-900 rounded-full animate-spin"></div>
                ) : "Découvrir mon opportunité"}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
                <p className="text-[10px] font-black text-[#00adef] uppercase tracking-widest mb-1">Poste suggéré</p>
                <h4 className="text-xl font-black text-gray-900">{suggestedJob || "Chargé de Clientèle Digitale"}</h4>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Nom</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-3 font-bold focus:border-[#00adef] outline-none transition-all"
                    value={formData.nom}
                    onChange={(e) => setFormData({...formData, nom: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Prénom</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-3 font-bold focus:border-[#00adef] outline-none transition-all"
                    value={formData.prenom}
                    onChange={(e) => setFormData({...formData, prenom: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-3 font-bold focus:border-[#00adef] outline-none transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Téléphone</label>
                  <input 
                    type="tel" 
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-3 font-bold focus:border-[#00adef] outline-none transition-all"
                    value={formData.telephone}
                    onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                  />
                </div>
              </div>

              <button 
                onClick={() => setStep(3)}
                disabled={!formData.nom || !formData.email}
                className="w-full bg-[#00adef] text-white py-5 rounded-full font-black shadow-lg hover:bg-[#009cd6] transition-all active:scale-95 uppercase tracking-widest"
              >
                Continuer
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <h4 className="text-xl font-black text-gray-900">Documents & Motivation</h4>
              
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-200 rounded-3xl p-8 text-center hover:border-[#00adef] transition-all cursor-pointer bg-gray-50 group">
                  <input 
                    type="file" 
                    className="hidden" 
                    id="cv-upload" 
                    onChange={(e) => setFormData({...formData, cvName: e.target.files?.[0]?.name || ''})}
                  />
                  <label htmlFor="cv-upload" className="cursor-pointer">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 text-[#00adef]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <p className="text-sm font-black text-gray-700">{formData.cvName || "Déposer votre CV (PDF, DOCX)"}</p>
                    <p className="text-xs text-gray-400 font-bold mt-1">Taille max : 5 Mo</p>
                  </label>
                </div>

                <textarea 
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-3xl px-6 py-4 font-medium focus:border-[#00adef] outline-none transition-all min-h-[120px]"
                  placeholder="Quelques mots sur votre motivation..."
                  value={formData.motivation}
                  onChange={(e) => setFormData({...formData, motivation: e.target.value})}
                ></textarea>
              </div>

              <button 
                onClick={handleSubmit}
                className="w-full bg-[#e60028] text-white py-5 rounded-full font-black shadow-lg hover:bg-[#c50020] transition-all active:scale-95 uppercase tracking-widest"
              >
                Envoyer ma candidature
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="text-center space-y-6 animate-in zoom-in-95 duration-500 py-10">
              <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-3xl font-black text-gray-900">C'est envoyé !</h3>
              <p className="text-gray-500 font-medium max-w-sm mx-auto">
                Merci {formData.prenom} ! Votre profil pour le poste de <span className="text-[#00adef] font-black">{suggestedJob}</span> a bien été transmis à nos recruteurs.
              </p>
              <button 
                onClick={onClose}
                className="bg-gray-900 text-white px-10 py-4 rounded-full font-black hover:bg-black transition-all"
              >
                Fermer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecruitmentModal;
