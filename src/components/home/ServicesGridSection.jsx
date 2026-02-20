import React from 'react';
import { Search, ClipboardCheck, TrendingUp, Users, Briefcase, Building2 } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function ServicesGridSection() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const services = [
    {
      icon: Search,
      titleEN: 'Talent Acquisition & Search',
      titleES: 'Adquisición de Talento y Búsqueda',
      descEN: 'Executive Search & Recruitment',
      descES: 'Búsqueda Ejecutiva y Reclutamiento',
      page: 'AcquisitionSearch',
      color: 'from-amber-500 to-orange-600'
    },
    {
      icon: ClipboardCheck,
      titleEN: 'Talent Assessment',
      titleES: 'Evaluación de Talento',
      descEN: 'Strategic assessments and potential analysis',
      descES: 'Evaluaciones estratégicas y análisis de potencial',
      page: 'Assessment',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      icon: TrendingUp,
      titleEN: 'Leadership Development',
      titleES: 'Desarrollo de Liderazgo',
      descEN: 'Training, Integration, Change Management, leadership and executive coaching',
      descES: 'Formación, Integración, Gestión del Cambio, liderazgo y coaching ejecutivo',
      page: 'LeadershipDevelopment',
      color: 'from-violet-500 to-purple-600'
    },
    {
      icon: Users,
      titleEN: 'Outplacement / Career Transition',
      titleES: 'Outplacement / Transición de Carrera',
      descEN: 'Outplacement, mobility and succession plans',
      descES: 'Outplacement, movilidad y planes de sucesión',
      page: 'Outplacement',
      color: 'from-teal-500 to-cyan-600'
    },
    {
      icon: Briefcase,
      titleEN: 'Workforce Solutions',
      titleES: 'Soluciones de Fuerza Laboral',
      descEN: 'RPO, MSP, Special Projects (Startup Ops, Specialized Recruitment)',
      descES: 'RPO, MSP, Proyectos Especiales (Operaciones Startup, Reclutamiento Especializado)',
      page: 'WorkforceSolutions',
      color: 'from-emerald-500 to-green-600'
    },
    {
      icon: Building2,
      titleEN: 'Business & Organizational Transformation',
      titleES: 'Transformación Empresarial y Organizacional',
      descEN: 'Restructuring, M&A, succession and growth',
      descES: 'Reestructuras, M&A, sucesión y crecimiento',
      page: 'OrganizationalTransformation',
      color: 'from-rose-500 to-pink-600'
    }
  ];

  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative">
          {/* Connecting lines for both rows */}
          <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent hidden lg:block" style={{ top: '56px' }}></div>
          <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent hidden lg:block" style={{ top: 'calc(50% + 56px)' }}></div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 lg:gap-10 relative">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  onClick={() => navigate(createPageUrl(service.page))}
                  className="group cursor-pointer flex flex-col items-center text-center"
                >
                  {/* Icon with background circle */}
                  <div className="relative z-10 w-20 h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 rounded-full bg-[#1A2535] border-2 border-amber-500/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-amber-500/60 transition-all duration-300 shadow-lg shadow-black/30 group-hover:shadow-amber-500/20">
                    <div className={`w-11 h-11 lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 lg:w-8 lg:h-8 xl:w-9 xl:h-9 text-white" />
                    </div>
                  </div>
                  
                  <h3 className="text-base lg:text-lg xl:text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors leading-tight px-2">
                    {language === 'en' ? service.titleEN : service.titleES}
                  </h3>

                  <p className="text-sm lg:text-base xl:text-lg text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors px-2">
                    {language === 'en' ? service.descEN : service.descES}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}