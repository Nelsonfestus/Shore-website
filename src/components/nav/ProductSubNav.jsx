import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';

export default function ProductSubNav({ items }) {
  const { language } = useLanguage();
  const [activeId, setActiveId] = useState(items[0]?.id || '');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (let i = items.length - 1; i >= 0; i--) {
        const section = document.getElementById(items[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveId(items[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Set initial active state
    return () => window.removeEventListener('scroll', handleScroll);
  }, [items]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 150;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="sticky top-[72px] z-40 bg-[#0e1726] border-b border-white/10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-1 overflow-x-auto scrollbar-hide">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`
                whitespace-nowrap px-4 py-4 text-sm font-medium transition-all
                ${activeId === item.id 
                  ? 'text-amber-400 border-b-2 border-amber-400' 
                  : 'text-gray-400 hover:text-white border-b-2 border-transparent'
                }
              `}
            >
              {item.label[language]}
            </button>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </nav>
  );
}