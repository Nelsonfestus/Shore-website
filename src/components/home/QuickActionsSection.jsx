import React from 'react';
import { useLanguage } from '../LanguageContext';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function QuickActionsSection() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const quickActions = [
    {
      textEN: 'How do I fill a critical executive role fast?',
      textES: '¿Cómo cubro un rol ejecutivo crítico con rapidez?',
      page: 'AcquisitionSearch'
    },
    {
      textEN: 'How do I plan leadership succession?',
      textES: '¿Cómo planifico la sucesión de liderazgo?',
      page: 'Assessment'
    },
    {
      textEN: 'How do I lead a restructure or M&A integration?',
      textES: '¿Cómo conduzco una reestructura o integración de M&A?',
      page: 'OrganizationalTransformation'
    },
    {
      textEN: 'How do I nearshore an operation in Mexico?',
      textES: '¿Cómo implemento una operación nearshore en México?',
      page: 'WorkforceSolutions'
    }
  ];

  return (
    <section className="py-12 bg-[#0F1B2E]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-gray-400 text-sm mb-6">
          {language === 'en' ? 'Response within 1 business day.' : 'Respuesta en 1 día hábil.'}
        </p>
        
        <div className="flex flex-wrap justify-center gap-3">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => navigate(createPageUrl(action.page))}
              className="px-5 py-3 rounded-full border border-white/20 bg-white/5 text-gray-300 text-sm hover:border-amber-500/60 hover:bg-amber-500/10 hover:text-amber-400 transition-all duration-300 backdrop-blur-sm"
            >
              {language === 'en' ? action.textEN : action.textES}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}