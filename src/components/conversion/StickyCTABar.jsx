import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '../LanguageContext';

export default function StickyCTABar({ scrollThreshold = 600, variant = 'career' }) {
  const { language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > scrollThreshold);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollThreshold]);

  const content = {
    career: {
      en: {
        text: "Ready to support your team? 93% placement success rate.",
        textMobile: "93% success rate",
        button1: "Compare Programs",
        button2: "Get Started"
      },
      es: {
        text: "¿Listo para apoyar a tu equipo? 93% de tasa de colocación.",
        textMobile: "93% tasa de éxito",
        button1: "Comparar Programas",
        button2: "Comenzar"
      }
    },
    home: {
      en: {
        text: "Transform your organization. 60+ years of excellence.",
        textMobile: "60+ years of excellence",
        button1: "Contact",
        button2: "Get Started"
      },
      es: {
        text: "Transforma tu organización. 60+ años de excelencia.",
        textMobile: "60+ años de excelencia",
        button1: "Contacto",
        button2: "Comenzar"
      }
    }
  };

  const t = content[variant][language];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleButton1Click = () => {
    if (variant === 'home') {
      scrollToSection('contact');
    } else {
      scrollToSection('comparison');
    }
  };

  const handleButton2Click = () => {
    if (variant === 'home') {
      scrollToSection('contact');
    } else {
      scrollToSection('contact-form');
    }
  };

  return (
    <div 
      className={`fixed top-[72px] left-0 right-0 z-40 transition-all duration-300 ease-out ${
        isVisible 
          ? 'translate-y-0 opacity-100' 
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="h-[50px] md:h-[60px] flex items-center justify-between">
            {/* Text */}
            <p className="text-gray-800 font-medium text-sm md:text-base">
              <span className="hidden md:inline">{t.text}</span>
              <span className="md:hidden">{t.textMobile}</span>
            </p>

            {/* Buttons */}
            <div className="flex items-center gap-2 md:gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleButton1Click}
                className="hidden md:flex border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 text-sm"
              >
                {t.button1}
              </Button>
              <Button
                size="sm"
                onClick={handleButton2Click}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm px-4 md:px-6 shadow-md shadow-orange-500/20"
              >
                {t.button2}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}