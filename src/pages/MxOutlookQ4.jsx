import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';

export default function MxOutlookQ4() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-green-500 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl('Home'))}
            className="text-gray-300 hover:text-white mb-8 -ml-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {language === 'en' ? 'Back to Home' : 'Volver al Inicio'}
          </Button>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {language === 'en' ? 'Mexico Talent Outlook: Q4 2025' : 'Panorama de Talento México: Q4 2025'}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl leading-relaxed">
            {language === 'en'
              ? 'Market analysis and talent trends for Mexico in Q4 2025.'
              : 'Análisis de mercado y tendencias de talento para México en Q4 2025.'}
          </p>
        </div>
      </section>
    </div>
  );
}