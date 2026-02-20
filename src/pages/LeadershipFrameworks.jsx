import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';
import { Helmet } from 'react-helmet-async';

export default function LeadershipFrameworks() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-pink-500 rounded-full blur-3xl animate-pulse"></div>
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
            {language === 'en' ? 'Leadership Frameworks' : 'Marcos de Liderazgo'}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl leading-relaxed">
            {language === 'en'
              ? 'Proven frameworks for developing and assessing leadership capabilities.'
              : 'Marcos comprobados para desarrollar y evaluar capacidades de liderazgo.'}
          </p>
        </div>
      </section>
    </div>
  );
}