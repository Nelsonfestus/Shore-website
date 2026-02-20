import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Compass, FileSearch, Globe } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function BenefitsSection() {
  const { language } = useLanguage();

  const benefits = [
    {
      icon: Compass,
      titleEN: 'Advisory-first',
      titleES: 'Asesoría primero',
      subtextEN: 'Strategy before search. We solve the right problem.',
      subtextES: 'Estrategia antes de la búsqueda. Resolvemos el problema correcto.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FileSearch,
      titleEN: 'Beyond the résumé',
      titleES: 'Más allá del CV',
      subtextEN: 'Proven assessments that predict performance.',
      subtextES: 'Evaluaciones comprobadas que predicen el desempeño.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Globe,
      titleEN: 'Global reach, local depth',
      titleES: 'Alcance global, expertise local',
      subtextEN: '29 countries, native market intelligence.',
      subtextES: '29 países, inteligencia de mercado nativa.',
      color: 'from-amber-500 to-orange-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-2 border-white/10 bg-gradient-to-br from-[#1A2F4A]/50 to-[#0F1B2E]/50 backdrop-blur-sm hover:border-white/20 transition-all duration-300 hover:scale-105"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-7 h-7 text-amber-400" />
                </div>
                <CardTitle className="text-2xl font-bold text-white">
                  {language === 'en' ? benefit.titleEN : benefit.titleES}
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <p className="text-gray-300 leading-relaxed">
                  {language === 'en' ? benefit.subtextEN : benefit.subtextES}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}