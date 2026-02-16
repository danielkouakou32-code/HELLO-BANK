
import React, { useState, useRef, useEffect } from 'react';
import { getBankingAdvice } from '../services/geminiService';
import { Message } from '../types';

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello ! Je suis votre conseiller virtuel de la Hello Team. Comment puis-je vous aider aujourd\'hui ?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    const aiResponse = await getBankingAdvice(input);
    setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#00adef] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform focus:outline-none ring-4 ring-white"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute bottom-24 right-0 w-[350px] sm:w-[400px] h-[550px] bg-white rounded-[2.5rem] shadow-3xl flex flex-col overflow-hidden border border-gray-100 animate-in slide-in-from-bottom-10">
          <div className="bg-[#00adef] p-6 text-white text-center">
            <h4 className="font-black text-lg">Hello Team</h4>
            <div className="flex items-center justify-center text-[10px] uppercase font-black tracking-widest mt-1 opacity-80">
              <span className="w-2 h-2 bg-[#d7f000] rounded-full mr-2 animate-pulse"></span>
              En ligne 24/7
            </div>
          </div>

          <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto bg-gray-50 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-5 py-3 rounded-2xl text-sm font-bold shadow-sm ${
                  m.role === 'user' 
                  ? 'bg-[#00adef] text-white rounded-tr-none' 
                  : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white px-5 py-3 rounded-2xl border border-gray-100 rounded-tl-none shadow-sm">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-[#00adef] rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-[#00adef] rounded-full animate-bounce delay-100"></div>
                    <div className="w-1.5 h-1.5 bg-[#00adef] rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-white border-t border-gray-50">
            <div className="relative">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Votre message..."
                className="w-full bg-gray-100 border-none rounded-2xl px-6 py-4 pr-14 text-sm font-bold focus:ring-2 focus:ring-[#00adef] outline-none"
              />
              <button 
                onClick={handleSend}
                className="absolute right-3 top-3 w-10 h-10 bg-[#00adef] text-white rounded-xl flex items-center justify-center shadow-lg active:scale-90 transition-transform"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AiAssistant;
