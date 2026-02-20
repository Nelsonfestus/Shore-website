import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronDown, ChevronRight, Phone, Mail, Target, Users, TrendingUp, Award, Briefcase, Zap, Info, Compass, Network, BookOpen, MessageSquare } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { Helmet } from 'react-helmet-async';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="group border border-teal-200/30 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-xl hover:shadow-teal-500/10 hover:border-teal-400 transition-all duration-500 hover:scale-[1.01] relative">
      <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 via-teal-500/5 to-teal-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-10 w-full flex items-center justify-between p-6 text-left hover:bg-teal-50/30 transition-colors duration-300"
      >
        <span className="font-semibold text-slate-900 pr-4 text-lg group-hover:text-teal-800 transition-colors duration-300">{question}</span>
        <ChevronDown className={`w-5 h-5 text-slate-500 group-hover:text-teal-600 flex-shrink-0 transition-all duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <p className="px-6 pb-6 text-slate-600 leading-relaxed text-base relative z-10">{answer}</p>
      </div>
    </div>
  );
}

function AnimatedCounter({ end, suffix = '', duration = 2500 }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = React.useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTime;
          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function OutplacementProfessional() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    affectedEmployees: '',
    message: ''
  });

  const metaDescription = language === 'es'
    ? 'Shore: Outplacement profesional y gerencial preparado para el futuro. Coaching personalizado con IA, planes de apoyo ágiles y optimización de perfil para 2026 y más allá. 65+ años.'
    : 'Shore: Future-ready professional and manager outplacement. Personalized AI-enhanced coaching, agile support plans, and profile optimization for 2026 and beyond. 65+ years.';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      breadcrumb: ['Home', 'Solutions', 'Outplacement', 'Professional & Manager Outplacement'],
      heroTitle: 'Professional & Manager Outplacement',
      heroSubtitle: 'Personalized Coaching for Career Success',
      heroDescription: 'Tailored career transition support for mid-level professionals and managers, leveraging AI-driven tools and expert coaching to confidently secure their next future-proof role.',
      getStarted: 'Schedule Consultation',
      
      stats: [
        { value: 93, suffix: '%', label: 'Placement Success', sub: 'Land roles within 90 days' },
        { value: 25, suffix: '+', label: 'Years in Outplacement', sub: 'Proven expertise since 2000' },
        { value: 12, suffix: ' mo', label: 'Program Duration', sub: '6-12 months of support' }
      ],

      overviewTitle: 'Why Choose Our Outplacement Services',
      overviewText: 'Mid-level professionals and managers need strategic, future-proof support to transition successfully. Our professional outplacement provides dedicated career coaching, AI-optimized job search strategies, and cutting-edge tools to land your next role faster and with greater confidence in today\'s dynamic market.',
      
      benefitsTitle: 'Program Benefits',
      benefits: [
        'Dedicated career coach assigned',
        'Weekly 1-on-1 coaching sessions',
        'Resume and LinkedIn optimization',
        'Interview preparation and practice',
        'Job search strategy and tools',
        'Salary negotiation coaching',
        'Information interviews guidance'
      ],

      processTitle: 'Our Professional Process',
      processSteps: [
        { step: '1', title: 'Career Assessment', desc: 'Evaluate your skills, experience, and career goals, including AI-driven assessment of personality, motivation, and professional behaviors, to create a personalized, future-focused action plan.' },
        { step: '2', title: 'Professional Branding', desc: 'Craft a compelling, ATS-friendly resume, optimize LinkedIn with AI suggestions, and develop your professional story for modern recruitment.' },
        { step: '3', title: 'Active Job Search', desc: 'Execute targeted job search strategy with weekly coaching and accountability.' },
        { step: '4', title: 'Landing Success', desc: 'Prepare for interviews, negotiate offers, and ensure smooth transition to new role.' }
      ],

      focusAreasTitle: 'Key Focus Areas',
      focusAreas: [
        { icon: Compass, title: 'Career Strategy', desc: 'Define clear career goals and develop actionable job search plans' },
        { icon: Network, title: 'Professional Network', desc: 'Activate your network and build new connections in your target industry' },
        { icon: BookOpen, title: 'Skills Development', desc: 'Identify skill gaps and access training resources to stay competitive' },
        { icon: MessageSquare, title: 'Interview Excellence', desc: 'Master behavioral interviews and presentation skills for success' }
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How long does professional outplacement typically take?', a: 'Most professionals land within 8-12 weeks, though we provide support for 6-12 months. Weekly coaching sessions keep you accountable and on track.' },
        { q: 'What is included in the program?', a: 'You receive a dedicated career coach, professional resume writing, LinkedIn optimization, weekly coaching sessions, job search tools, interview prep, and salary negotiation support.' },
        { q: 'Can I work with my coach remotely?', a: 'Yes, all coaching sessions can be conducted via video call, phone, or in-person based on your preference and location.' },
        { q: 'Do you help with industry transitions?', a: 'Absolutely. Our coaches specialize in helping professionals pivot to new industries by identifying transferable skills and positioning your experience effectively.' }
      ],

      formTitle: 'Begin Your Career Transition',
      formSubtitle: 'Tell us about your career goals and we\'ll create a personalized outplacement plan.',
      submitButton: 'Request Consultation',
      preferToTalk: 'Prefer to Talk?',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Outplacement', 'Outplacement Profesional y Gerencial'],
      heroTitle: 'Outplacement Profesional y Gerencial',
      heroSubtitle: 'Coaching Personalizado para el Éxito Profesional',
      heroDescription: 'Apoyo de transición de carrera personalizado para profesionales y gerentes de nivel medio, aprovechando herramientas impulsadas por IA y coaching experto para asegurar con confianza su próximo rol a prueba de futuro.',
      getStarted: 'Agendar Consulta',
      
      stats: [
        { value: 93, suffix: '%', label: 'Éxito en Colocación', sub: 'Consiguen roles en 90 días' },
        { value: 25, suffix: '+', label: 'Años en Outplacement', sub: 'Experiencia comprobada desde 2000' },
        { value: 12, suffix: ' ms', label: 'Duración del Programa', sub: '6-12 meses de apoyo' }
      ],

      overviewTitle: 'Por Qué Elegirnos',
      overviewText: 'Los profesionales y gerentes de nivel medio requieren apoyo estratégico y orientado al futuro para lograr transiciones exitosas. Nuestro servicio de outplacement profesional ofrece coaching de carrera personalizado, estrategias de búsqueda laboral optimizadas con IA y herramientas de última generación para asegurar su próxima posición con mayor rapidez y confianza en el competitivo entorno actual.',
      
      benefitsTitle: 'Beneficios del Programa',
      benefits: [
        'Coach de carrera dedicado asignado',
        'Sesiones semanales de coaching 1-a-1',
        'Optimización de CV y LinkedIn',
        'Preparación y práctica de entrevistas',
        'Estrategia y herramientas de búsqueda',
        'Coaching de negociación salarial',
        'Guía de entrevistas informativas'
      ],

      processTitle: 'Nuestro Proceso Profesional',
      processSteps: [
        { step: '1', title: 'Evaluación de Carrera', desc: 'Evalúa tus habilidades, experiencia y objetivos de carrera, incluyendo la evaluación de personalidad, motivación y comportamientos profesionales impulsada por IA, para crear un plan de acción personalizado y centrado en el futuro.' },
        { step: '2', title: 'Marca Profesional', desc: 'Crea un CV convincente y amigable con ATS, optimiza LinkedIn con sugerencias de IA y desarrolla tu historia profesional para el reclutamiento moderno.' },
        { step: '3', title: 'Búsqueda Activa', desc: 'Ejecuta estrategia de búsqueda dirigida con coaching semanal y responsabilidad.' },
        { step: '4', title: 'Éxito en Colocación', desc: 'Prepárate para entrevistas, negocia ofertas y asegura transición fluida a nuevo rol.' }
      ],

      focusAreasTitle: 'Áreas Clave de Enfoque',
      focusAreas: [
        { icon: Compass, title: 'Estrategia de Carrera', desc: 'Define objetivos claros de carrera y desarrolla planes de búsqueda accionables' },
        { icon: Network, title: 'Red Profesional', desc: 'Activa tu red y construye nuevas conexiones en tu industria objetivo' },
        { icon: BookOpen, title: 'Desarrollo de Habilidades', desc: 'Identifica brechas de habilidades y accede a recursos de capacitación' },
        { icon: MessageSquare, title: 'Excelencia en Entrevistas', desc: 'Domina entrevistas conductuales y habilidades de presentación virtual con retroalimentación impulsada por IA y simulaciones realistas para procesos de reclutamiento modernos.' }
      ],

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Cuánto tiempo toma típicamente el outplacement profesional?', a: 'La mayoría de los profesionales consiguen empleo en 8-12 semanas, aunque proporcionamos apoyo durante 6-12 meses. Sesiones semanales de coaching te mantienen responsable y en el camino.' },
        { q: '¿Qué incluye el programa?', a: 'Recibes un coach de carrera dedicado, redacción profesional de CV, optimización de LinkedIn, sesiones semanales de coaching, herramientas de búsqueda, preparación de entrevistas y apoyo en negociación salarial.' },
        { q: '¿Puedo trabajar con mi coach remotamente?', a: 'Sí, todas las sesiones de coaching se pueden realizar por video llamada, teléfono o en persona según tu preferencia y ubicación.' },
        { q: '¿Ayudan con transiciones de industria?', a: 'Absolutamente. Nuestros coaches se especializan en ayudar a profesionales a hacer pivote a nuevas industrias identificando habilidades transferibles y posicionando tu experiencia efectivamente.' }
      ],

      formTitle: 'Comienza Tu Transición de Carrera',
      formSubtitle: 'Cuéntanos sobre tus objetivos de carrera y crearemos un plan de outplacement personalizado.',
      submitButton: 'Solicitar Consulta',
      preferToTalk: '¿Prefieres Hablar?',
      responseTime: 'Respondemos en 24 horas'
    }
  };

  const t = content[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(language === 'en' ? 'Thank you! We will contact you within 24 hours.' : '¡Gracias! Te contactaremos en 24 horas.');
    setFormData({ fullName: '', email: '', company: '', phone: '', affectedEmployees: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{language === 'es' ? 'Shore - Outplacement Profesional' : 'Shore - Professional Outplacement'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Outplacement Profesional' : 'Shore - Professional Outplacement'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Outplacement Profesional' : 'Shore - Professional Outplacement'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>

      <StickyCTABar scrollThreshold={600} variant="career" />
      <WhatsAppFloatButton phoneNumber="525559667342" />

      {/* Breadcrumbs */}
      <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-200/60 pt-20 backdrop-blur-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-transparent to-teal-500/5"></div>
        <div className="max-w-7xl mx-auto px-6 py-4 relative z-10">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            {t.breadcrumb.map((crumb, index) => (
              <React.Fragment key={index}>
                {index > 0 && <ChevronRight className="w-4 h-4 text-slate-400" />}
                {index < t.breadcrumb.length - 1 ? (
                  <Link 
                    to={createPageUrl(crumb === 'Home' || crumb === 'Inicio' ? 'Home' : crumb === 'Solutions' || crumb === 'Soluciones' ? 'Home' : 'Outplacement')} 
                    className="hover:text-teal-600 transition-all duration-200 hover:underline underline-offset-4 relative group"
                  >
                    {crumb}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-500 group-hover:w-full transition-all duration-300"></span>
                  </Link>
                ) : (
                  <span className="text-slate-900 font-semibold">{crumb}</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transform scale-105 transition-transform duration-[10000ms]"
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/cffa1f745_unnamed.jpg')", backgroundPosition: 'center 20%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-950/90 via-teal-900/85 to-cyan-950/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1] drop-shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-1000" style={{ fontFeatureSettings: '"ss01", "cv01"' }}>
            {t.heroTitle}
          </h1>
          <p className="text-2xl md:text-3xl text-teal-100/95 mb-4 font-light tracking-wide drop-shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
            {t.heroSubtitle}
          </p>
          <p className="text-lg md:text-xl text-white/85 max-w-3xl mx-auto leading-relaxed drop-shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            {t.heroDescription}
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2944&auto=format&fit=crop")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(100%)'
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-gradient-to-r from-teal-100/30 via-cyan-100/30 to-teal-100/30 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
            {t.stats.map((stat, index) => (
              <div key={index} className="text-center group cursor-default">
                <div className="relative inline-block mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 blur-2xl scale-150 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                  <div className="relative text-5xl md:text-6xl font-bold bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2500} />
                  </div>
                </div>
                <div className="text-slate-700 text-sm font-semibold tracking-wider uppercase mb-1.5 group-hover:text-teal-700 transition-colors duration-300">
                  {stat.label}
                </div>
                {stat.sub && (
                  <div className="text-slate-500 text-xs tracking-wide group-hover:text-slate-600 transition-colors duration-300">
                    {stat.sub}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-8">
            {t.overviewTitle}
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed text-center max-w-4xl mx-auto mb-16">
            {t.overviewText}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8">
            {t.benefits.map((benefit, index) => {
              const icons = [Target, Users, TrendingUp, Award, Briefcase, Zap, Info];
              const Icon = icons[index % icons.length];
              return (
                <div key={index} className="text-center group cursor-default">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-teal-100 to-teal-50 flex items-center justify-center group-hover:shadow-xl group-hover:shadow-teal-500/20 group-hover:scale-110 transition-all duration-300 border border-teal-200/50 group-hover:border-teal-300">
                    <Icon className="w-8 h-8 text-teal-600 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-900 transition-colors duration-300">{benefit}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 bg-gradient-to-br from-teal-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t.focusAreasTitle}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {t.focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div key={index} className="group bg-white rounded-2xl p-8 border border-teal-200 shadow-sm hover:shadow-2xl hover:shadow-teal-500/15 hover:border-teal-400 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center mb-4 shadow-lg shadow-teal-500/30 group-hover:shadow-2xl group-hover:shadow-teal-500/40 group-hover:scale-110 transition-all duration-500">
                      <Icon className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors duration-300">{area.title}</h3>
                    <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">{area.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process - Connected Circles */}
      <section className="py-24 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-900/20 via-slate-900 to-slate-900"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-4xl font-bold text-white mb-20 text-center">{t.processTitle}</h2>
          
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-[90px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-teal-500/30 to-transparent"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
              {t.processSteps.map((step, index) => {
                const icons = [
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>,
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                ];
                
                return (
                  <div key={index} className="flex flex-col items-center text-center group">
                    {/* Multi-ring glowing circle */}
                    <div className="relative mb-8">
                      {/* Outer glow rings */}
                      <div className="absolute inset-0 rounded-full bg-teal-500/10 blur-xl group-hover:bg-teal-500/20 transition-all duration-500" style={{ width: '180px', height: '180px', left: '-30px', top: '-30px' }}></div>
                      <div className="absolute inset-0 rounded-full border-2 border-teal-500/20 group-hover:border-teal-500/40 transition-all duration-500" style={{ width: '150px', height: '150px', left: '-15px', top: '-15px' }}></div>
                      <div className="absolute inset-0 rounded-full border-2 border-teal-500/30 group-hover:border-teal-500/50 transition-all duration-500" style={{ width: '135px', height: '135px', left: '-7.5px', top: '-7.5px' }}></div>
                      
                      {/* Main circle */}
                      <div className="relative w-[120px] h-[120px] rounded-full bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center text-white shadow-2xl shadow-teal-500/50 group-hover:scale-105 transition-all duration-500 border-4 border-teal-400/30">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent"></div>
                        {icons[index]}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors duration-300">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-xs group-hover:text-gray-300 transition-colors duration-300">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            {language === 'en' ? 'Explore Other Outplacement Services' : 'Explora Otros Servicios de Outplacement'}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { titleEN: 'Executive Outplacement', titleES: 'Outplacement Ejecutivo', descEN: 'Elite service for C-suite and senior leaders', descES: 'Servicio élite para líderes C-suite y senior', page: 'OutplacementEjecutivo', color: 'from-amber-500 to-amber-600' },
              { titleEN: 'Group Outplacement Programs', titleES: 'Programas de Outplacement Grupal', descEN: 'Scalable solutions for workforce transitions', descES: 'Soluciones escalables para transiciones de fuerza laboral', page: 'OutplacementGroup', color: 'from-blue-500 to-blue-600' }
            ].map((service, index) => (
              <div
                key={index}
                onClick={() => navigate(createPageUrl(service.page))}
                className="group bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-gray-200 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                  {language === 'en' ? service.titleEN : service.titleES}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {language === 'en' ? service.descEN : service.descES}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-gradient-to-br from-teal-50 to-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t.faqTitle}</h2>
          <div className="space-y-4">
            {t.faqs.map((faq, index) => (
              <FaqItem key={index} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {t.formTitle}
              </h2>
              <p className="text-gray-600 mb-8">
                {t.formSubtitle}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Full Name' : 'Nombre Completo'}</label>
                    <Input 
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-teal-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">Email</label>
                    <Input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-teal-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Company' : 'Empresa'}</label>
                    <Input 
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Phone' : 'Teléfono'}</label>
                    <Input 
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-teal-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Number of Affected Employees' : 'Número de Empleados Afectados'}</label>
                  <Input 
                    value={formData.affectedEmployees}
                    onChange={(e) => setFormData({...formData, affectedEmployees: e.target.value})}
                    placeholder={language === 'en' ? 'e.g., 10-50' : 'ej., 10-50'}
                    className="bg-white border-gray-300 text-gray-900 focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your situation' : 'Cuéntanos sobre tu situación'}</label>
                  <Textarea 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-white border-gray-300 text-gray-900 min-h-[120px] focus:border-teal-500"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold py-6 text-lg shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 hover:scale-[1.02] transition-all duration-300"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  {t.submitButton}
                </Button>

                <p className="text-gray-600 text-sm text-center">
                  ⏱ {t.responseTime}
                </p>
              </form>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-50 shadow-lg hover:shadow-xl transition-all duration-500">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/000954664_image.png"
                  alt="Professional outplacement"
                  className="w-full h-[300px] object-contain hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="bg-gradient-to-br from-[#0F1B2E] to-[#1a2942] rounded-2xl p-6 border border-teal-500/20 shadow-xl hover:shadow-2xl hover:shadow-teal-500/10 hover:border-teal-500/40 transition-all duration-500 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-teal-100 transition-colors duration-300">{t.preferToTalk}</h3>
                  <div className="space-y-4">
                    <a href="tel:+525550898851" className="flex items-center gap-4 text-gray-300 hover:text-white transition-all duration-300 group/link">
                      <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center group-hover/link:bg-blue-500/30 group-hover/link:scale-110 transition-all duration-300">
                        <Phone className="w-5 h-5 text-blue-400 group-hover/link:scale-110 transition-transform duration-300" />
                      </div>
                      <span className="group-hover/link:translate-x-1 transition-transform duration-300">+52 (55) 5089 8851</span>
                    </a>
                    <a href="mailto:info@shore.com.mx" className="flex items-center gap-4 text-gray-300 hover:text-white transition-all duration-300 group/link">
                      <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center group-hover/link:bg-blue-500/30 group-hover/link:scale-110 transition-all duration-300">
                        <Mail className="w-5 h-5 text-blue-400 group-hover/link:scale-110 transition-transform duration-300" />
                      </div>
                      <span className="group-hover/link:translate-x-1 transition-transform duration-300">info@shore.com.mx</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}