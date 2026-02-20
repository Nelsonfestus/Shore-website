import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';

export default function Privacy() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-amber-500 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl('Home'))}
            className="text-gray-300 hover:text-white mb-8 -ml-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {language === 'en' ? 'Back to Home' : 'Volver al Inicio'}
          </Button>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {language === 'en' ? 'Privacy Policy' : 'Política de Privacidad'}
          </h1>
          
          <div className="prose prose-invert max-w-none">
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              {language === 'en'
                ? 'Last updated: January 2025'
                : 'Última actualización: Enero 2025'}
            </p>
            
            <div className="text-gray-300 space-y-4">
              <p>
                {language === 'en'
                  ? 'The Shore Group is committed to protecting your privacy and personal information. This privacy policy outlines how we collect, use, and safeguard your data.'
                  : 'The Shore Group está comprometido a proteger tu privacidad e información personal. Esta política de privacidad describe cómo recopilamos, usamos y protegemos tus datos.'}
              </p>
              
              <h2 className="text-2xl font-bold text-white mt-8 mb-4">
                {language === 'en' ? 'Information We Collect' : 'Información que Recopilamos'}
              </h2>
              <p>
                {language === 'en'
                  ? 'We collect information you provide directly to us, including name, email, company details, and any other information you choose to provide.'
                  : 'Recopilamos información que nos proporcionas directamente, incluyendo nombre, correo electrónico, detalles de la empresa y cualquier otra información que elijas proporcionar.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}