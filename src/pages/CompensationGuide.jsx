import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';

export default function CompensationGuide() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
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
            {language === 'en' ? '2026 Executive Compensation Guide' : 'Guía de Compensación Ejecutiva 2026'}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl leading-relaxed">
            {language === 'en'
              ? 'Comprehensive data and insights on executive compensation trends.'
              : 'Datos completos e insights sobre tendencias de compensación ejecutiva.'}
          </p>
        </div>
      </section>
    </div>
  );
}