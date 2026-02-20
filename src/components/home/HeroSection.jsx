import React, { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Building2, UserCircle, Award, Search, ClipboardCheck, TrendingUp, Users, Briefcase, Building2 as Building2Icon } from 'lucide-react';

// Theme color: blue-500 = #3b82f6, blue-600 = #2563eb
import { useLanguage } from '../LanguageContext';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function HeroSection() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.fade-in-element');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Search,
      titleEN: 'Executive Search',
      titleES: 'Búsqueda Ejecutiva',
      descEN: 'Executive Search & Recruitment',
      descES: 'Búsqueda Ejecutiva y Reclutamiento',
      page: 'ExecutiveSearch',
      color: 'from-amber-500 to-orange-600'
    },
    {
      icon: Users,
      titleEN: 'Outplacement',
      titleES: 'Outplacement',
      descEN: 'Career transition & succession planning',
      descES: 'Transición de carrera y planes de sucesión',
      page: 'Outplacement',
      color: 'from-teal-500 to-cyan-600'
    },
    {
      icon: ClipboardCheck,
      titleEN: 'Assessments',
      titleES: 'Assessments',
      descEN: 'Strategic assessments & potential analysis',
      descES: 'Evaluaciones estratégicas y análisis de potencial',
      page: 'Assessment',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      icon: TrendingUp,
      titleEN: 'Leadership Development',
      titleES: 'Desarrollo de Liderazgo',
      descEN: 'Coaching & change management',
      descES: 'Coaching y gestión del cambio',
      page: 'LeadershipDevelopment',
      color: 'from-violet-500 to-purple-600'
    },
    {
      icon: Building2Icon,
      titleEN: 'Organizational Transformation',
      titleES: 'Transformación Organizacional',
      descEN: 'Restructuring, M&A & growth',
      descES: 'Reestructuras, M&A y crecimiento',
      page: 'OrganizationalTransformation',
      color: 'from-rose-500 to-pink-600'
    },
    {
      icon: Briefcase,
      titleEN: 'Workforce Solutions',
      titleES: 'Soluciones de Capital Humano',
      descEN: 'RPO, MSP & special projects',
      descES: 'RPO, MSP y proyectos especiales',
      page: 'WorkforceSolutions',
      color: 'from-emerald-500 to-green-600'
    }
  ];



  return (
    <section ref={heroRef} className="relative min-h-[75vh] flex items-center bg-gradient-to-br from-[#0A1628] via-[#152238] to-[#1A2F4A] overflow-hidden">
      {/* Background image - abstract network/connections */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2832&auto=format&fit=crop")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'screen'
        }}
      />

      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/90 via-[#0A1628]/70 to-[#0A1628]/50" />

      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            <div className="space-y-6 fade-in-element opacity-0 transition-all duration-1000">
              <h1 className="text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight overflow-hidden">
                <span className="block hero-text-reveal" style={{ animationDelay: '0.1s' }}>
                  {t.heroTitle}
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 hero-text-reveal" style={{ animationDelay: '0.4s' }}>
                  {t.heroSubtitle}
                </span>
              </h1>
              
              <p className="text-lg lg:text-xl text-gray-300 leading-relaxed">
                {t.heroDescription}
              </p>
              </div>
              </div>

          {/* Right Columns - Services Cards (2 columns, 3 rows) */}
          <div className="hidden lg:grid grid-cols-2 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <button
                  key={index}
                  onClick={() => navigate(createPageUrl(service.page))}
                  className="group relative flex items-center gap-4 p-5 rounded-xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 hover:border-blue-500/60 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-500 text-left backdrop-blur-sm overflow-hidden hover:-translate-y-1"
                >
                  {/* Subtle gradient overlay on hover */}
                                          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:to-transparent transition-all duration-500 rounded-xl"></div>

                                          {/* Animated border glow */}
                                          <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: 'inset 0 0 20px rgba(59, 130, 246, 0.1)' }}></div>

                  <div className="relative z-10 w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/30 to-blue-600/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-blue-500/10">
                                            <Icon className="w-7 h-7 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  </div>

                  <div className="relative z-10 flex-1">
                    <div className="text-base font-bold text-white group-hover:text-blue-400 transition-colors duration-300 leading-tight">
                      {language === 'en' ? service.titleEN : service.titleES}
                    </div>
                    <div className="text-xs text-gray-400 mt-1 leading-relaxed group-hover:text-gray-300 transition-colors">
                      {language === 'en' ? service.descEN : service.descES}
                    </div>

                    {/* Learn More indicator */}
                                              <div className="flex items-center gap-1 mt-2 text-xs font-medium text-blue-500/0 group-hover:text-blue-400 transition-all duration-300 transform translate-x-0 group-hover:translate-x-1">
                      <span>{language === 'en' ? 'Learn more' : 'Saber más'}</span>
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-in {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        @keyframes textReveal {
          0% {
            opacity: 0;
            transform: translateY(100%);
            filter: blur(8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }
        .hero-text-reveal {
          animation: textReveal 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: inherit;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}