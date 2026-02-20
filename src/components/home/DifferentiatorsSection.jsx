import React from 'react';
import { Calendar, BarChart3, Lightbulb, Trophy, Building2, Globe, Heart, CheckCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import AnimatedCounter from './AnimatedCounter';

export default function DifferentiatorsSection() {
  const { language } = useLanguage();

  const differentiators = [
    {
      icon: Calendar,
      titleEN: 'Leaders Since 1960',
      titleES: 'Líderes desde 1960',
      descEN: 'Over 65 years transforming organizations and managing talent in Mexico and Latin America.',
      descES: 'Más de 65 años transformando organizaciones y gestionando talento en México y América Latina.'
    },
    {
      icon: BarChart3,
      titleEN: 'Proven Impact',
      titleES: 'Impacto Comprobado',
      descEN: 'Advisory to 1,000+ companies, 40,000 executives placed, and 3 million people employed.',
      descES: 'Asesoramiento a más de 1,000 empresas, 40,000 ejecutivos colocados y 3 millones de personas empleadas.'
    },
    {
      icon: Lightbulb,
      titleEN: 'Constant Innovation',
      titleES: 'Innovación Constante',
      descEN: 'Pioneers in AI-powered recruitment, advanced assessments (LeaderFit™, Hogan) and data-driven strategies.',
      descES: 'Pioneros en reclutamiento con IA, evaluaciones avanzadas (LeaderFit™, Hogan) y estrategias basadas en datos.'
    },
    {
      icon: Trophy,
      titleEN: 'Market Leadership',
      titleES: 'Liderazgo de Mercado',
      descEN: '#1 in Executive Search, Outplacement and Talent Development in Latin America.',
      descES: '#1 en Executive Search, Outplacement y Desarrollo de Talento en Latinoamérica.'
    },
    {
      icon: Building2,
      titleEN: 'Corporate Focus',
      titleES: 'Enfoque Corporativo',
      descEN: 'Specialists in large and medium enterprises with high-impact integral solutions.',
      descES: 'Especialistas en empresas grandes y medianas con soluciones integrales de alto impacto.'
    },
    {
      icon: Globe,
      titleEN: 'Global + Local',
      titleES: 'Global + Local',
      descEN: 'International network with regional knowledge for precise and tailored solutions.',
      descES: 'Red internacional con conocimiento regional para soluciones precisas y adaptadas.'
    },
    {
      icon: Heart,
      titleEN: 'Diversity Commitment',
      titleES: 'Compromiso con Diversidad',
      descEN: 'Inclusive practices that drive innovation. First firm in the sector with SBTi-endorsed goals.',
      descES: 'Prácticas inclusivas que impulsan innovación. Primera firma del sector con metas avaladas por SBTi.'
    },
    {
      icon: CheckCircle,
      titleEN: 'Tangible Results',
      titleES: 'Resultados Tangibles',
      descEN: 'Proven transformation in 41% of companies in the Expansión 500 ranking.',
      descES: 'Transformación comprobada en el 41% de las empresas del ranking Expansión 500.'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-100 via-slate-50 to-white relative overflow-hidden">
      {/* Subtle abstract connection/data background */}
      <div 
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2944&auto=format&fit=crop")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(100%)'
        }}
      />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-100/40 rounded-full blur-3xl"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {[
            { value: 65, suffix: '+', labelEN: 'Years of Excellence', labelES: 'Años de Excelencia', subEN: 'Since 1960', subES: 'Desde 1960' },
            { value: 1000, suffix: '+', labelEN: 'Companies Advised', labelES: 'Empresas Asesoradas', subEN: 'Across Mexico & LATAM', subES: 'En México y LATAM' },
            { value: 40000, suffix: '+', labelEN: 'Executives Placed', labelES: 'Ejecutivos Colocados', subEN: 'Senior & C-suite leaders', subES: 'Líderes senior y C-suite' },
            { value: 3, suffix: 'M+', labelEN: 'People Employed', labelES: 'Personas Empleadas', subEN: 'Globally', subES: 'Globalmente' }
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color: '#F97316' }}>
                <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2500} />
              </div>
              <div className="text-blue-600 text-sm font-medium tracking-wide uppercase">
                {language === 'en' ? stat.labelEN : stat.labelES}
              </div>
              <div className="text-gray-400 text-xs mt-1">
                {language === 'en' ? stat.subEN : stat.subES}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {language === 'en' ? 'Why Companies Choose Us' : 'Por Qué Las Empresas Nos Eligen'}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Strategic talent partners trusted by leading organizations across industries.'
              : 'Socios estratégicos de talento en quienes confían organizaciones líderes en todas las industrias.'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                className="group flex items-start gap-5 py-4 px-2 rounded-xl transition-all duration-500 hover:bg-gradient-to-r hover:from-blue-50/80 hover:to-transparent"
              >
                {/* Icon with animated ring */}
                <div className="relative flex-shrink-0">
                  <div className="absolute inset-0 rounded-full bg-blue-400/20 scale-100 group-hover:scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors duration-300 relative inline-block">
                    {language === 'en' ? item.titleEN : item.titleES}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-500"></span>
                  </h3>
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {language === 'en' ? item.descEN : item.descES}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}