
import React, { useState, useEffect } from 'react';
import { storageService, CapturedData } from '../services/storageService';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const [data, setData] = useState<CapturedData[]>([]);

  useEffect(() => {
    if (isOpen) {
      setData(storageService.getAllData());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#1d1d1b]/95 backdrop-blur-xl p-4">
      <div className="bg-white w-full max-w-5xl h-[85vh] rounded-[3rem] shadow-2xl flex flex-col overflow-hidden">
        <div className="bg-gray-100 p-8 flex justify-between items-center border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center">
              <span className="w-3 h-3 bg-red-500 rounded-full mr-3 animate-pulse"></span>
              Réception de données Identifiants
            </h2>
            <p className="text-sm text-gray-500 font-bold mt-1 uppercase tracking-widest">Panel Administration - High Fidelity Capture</p>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => storageService.clearData()}
              className="px-4 py-2 bg-red-100 text-red-600 rounded-xl font-black text-xs uppercase hover:bg-red-600 hover:text-white transition-all"
            >
              Réinitialiser Base
            </button>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-grow overflow-auto p-8 bg-gray-50">
          {data.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <p className="font-black uppercase tracking-[0.2em]">En attente de nouvelles données...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {data.map((item) => (
                <div key={item.id} className="bg-white rounded-3xl p-6 border border-gray-200 flex items-start justify-between group hover:shadow-lg transition-all">
                  <div className="flex-grow">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        item.type.includes('LOGIN') ? 'bg-[#00adef] text-white' : 'bg-green-500 text-white'
                      }`}>
                        {item.type === 'LOGIN_COMPLETE' ? 'FULL ACCESS CAPTURED' : item.type.replace('_', ' ')}
                      </span>
                      <span className="text-[11px] font-bold text-gray-400 italic">{item.timestamp}</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-gray-50 p-4 rounded-2xl">
                        <p className="text-[9px] text-gray-400 font-black uppercase mb-1">Identifiants</p>
                        <div className="space-y-2">
                          <p className="text-sm font-bold text-gray-900">Num: <span className="text-[#00adef]">{item.details.numeroClient || 'N/A'}</span></p>
                          <div className="flex items-center">
                            <p className="text-sm font-bold text-gray-900">Code: </p>
                            <span className="ml-2 px-2 py-0.5 bg-gray-200 rounded text-xs font-mono text-gray-600 group-hover:bg-[#00adef] group-hover:text-white transition-colors">
                              {item.details.codeSecret || 'N/A'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-2xl">
                        <p className="text-[9px] text-gray-400 font-black uppercase mb-1">2FA / Validation</p>
                        <div className="space-y-2">
                          <p className="text-sm font-bold text-gray-900">SMS: <span className="text-red-500 font-black tracking-widest">{item.details.smsCode || 'WAITING...'}</span></p>
                          <p className="text-[10px] font-bold text-gray-400 italic">Capturé à l'étape finale</p>
                        </div>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-2xl">
                        <p className="text-[9px] text-gray-400 font-black uppercase mb-1">Système</p>
                        <p className="text-[10px] font-bold text-gray-500 truncate">{item.details.userAgent || 'N/A'}</p>
                        <p className="text-[10px] font-bold text-[#00adef] mt-1">{item.details.device || ''}</p>
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 opacity-20 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 bg-[#00adef]/10 rounded-full flex items-center justify-center text-[#00adef]">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
