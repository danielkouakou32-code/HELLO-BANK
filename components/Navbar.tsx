
import React from 'react';

const Navbar: React.FC = () => {
  const categories = [
    { name: 'Particuliers', active: true },
    { name: 'Professionnels', active: false },
    { name: 'Hello Prime', active: false },
    { name: 'Hello One', active: false },
    { name: 'Hello Business', active: false }
  ];

  return (
    <nav className="bg-gray-50 text-gray-600 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-12 h-14 items-center text-[12px] font-black uppercase tracking-[0.15em] whitespace-nowrap overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <a 
              key={cat.name} 
              href="#" 
              className={`hover:text-[#00adef] transition-all h-full flex items-center border-b-4 ${cat.active ? 'border-[#00adef] text-[#00adef]' : 'border-transparent'}`}
            >
              {cat.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
