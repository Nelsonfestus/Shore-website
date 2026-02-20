import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, TrendingUp, Users, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';

export default function CaseStudies() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const cases = [
    {
      icon: TrendingUp,
      titleEN: 'CFO Search in 42 Days',
      titleES: 'Búsqueda de CFO en 42 Días',
      descEN: 'TechVentures Global - Series C SaaS company',
      descES: 'TechVentures Global - Empresa SaaS Serie C',
      resultEN: '3-year retention',
      resultES: 'Retención de 3 años'
    },
    {
      icon: Users,
      titleEN: '60% Engineering Team to Mexico',
      titleES: '60% del Equipo de Ingeniería a México',
      descEN: 'Manufacturing Solutions Inc - Industrial',
      descES: 'Manufacturing Solutions Inc - Industrial',
      resultEN: '40% cost reduction',
      resultES: '40% reducción de costos'
    },
    {
      icon: Globe,
      titleEN: 'Leadership Assessment Program',
      titleES: 'Programa de Evaluación de Liderazgo',
      descEN: 'Retail Innovations - Fortune 500',
      descES: 'Retail Innovations - Fortune 500',
      resultEN: '95% succession-ready',
      resultES: '95% listos para sucesión'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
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
            {language === 'en' ? 'Success Stories' : 'Historias de Éxito'}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl leading-relaxed mb-12">
            {language === 'en'
              ? 'Real results for real businesses across industries and geographies.'
              : 'Resultados reales para empresas reales en diversas industrias y geografías.'}
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {cases.map((caseStudy, index) => (
              <Card
                key={index}
                className="border-2 border-purple-500/20 bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 backdrop-blur-md hover:border-purple-500/40 transition-all duration-300 hover:scale-105"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4">
                    <caseStudy.icon className="w-7 h-7 text-purple-400" />
                  </div>
                  <CardTitle className="text-xl text-white">
                    {language === 'en' ? caseStudy.titleEN : caseStudy.titleES}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-400">
                    {language === 'en' ? caseStudy.descEN : caseStudy.descES}
                  </p>
                  <div className="pt-4 border-t border-white/10">
                    <div className="text-amber-400 font-semibold">
                      {language === 'en' ? caseStudy.resultEN : caseStudy.resultES}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}