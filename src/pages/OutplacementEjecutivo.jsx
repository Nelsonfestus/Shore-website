import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronDown, ChevronRight, Phone, Mail, Shield, Users, TrendingUp, Award, Star, Zap } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { Helmet } from 'react-helmet-async';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="group border border-blue-200/30 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-400 transition-all duration-500 hover:scale-[1.01] relative">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-10 w-full flex items-center justify-between p-6 text-left hover:bg-blue-50/30 transition-colors duration-300"
      >
        <span className="font-semibold text-slate-900 pr-4 text-lg group-hover:text-blue-800 transition-colors duration-300">{question}</span>
        <ChevronDown className={`w-5 h-5 text-slate-500 group-hover:text-blue-600 flex-shrink-0 transition-all duration-300 ${isOpen ? 'rotate-180' : ''}`} />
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

export default function OutplacementEjecutivo() {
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
    ? 'Shore: Outplacement ejecutivo premium para líderes C-suite y senior. Coaching ilimitado, red ejecutiva y posicionamiento en consejos. 65+ años.'
    : 'Shore: Premium executive outplacement for C-suite and senior leaders. Unlimited coaching, executive network, and board positioning. 65+ years.';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      breadcrumb: ['Home', 'Solutions', 'Outplacement', 'Executive Outplacement'],
      heroTitle: 'Executive Outplacement',
      heroSubtitle: 'Premium & Future-Ready Service for Senior Leaders',
      heroDescription: 'Personalized 1-on-1 support for C-suite and senior leaders, leveraging advanced AI insights and strategic networks to confidently navigate their future.',
      getStarted: 'Schedule Consultation',
      
      stats: [
        { value: 95, suffix: '%', label: 'Placement Success', sub: 'C-suite placements within 6 months' },
        { value: 25, suffix: '+', label: 'Years in Outplacement', sub: 'Proven expertise since 2000' },
        { value: 12, suffix: 'mo', label: 'Program Duration', sub: 'Up to 24 months available' }
      ],

      overviewTitle: 'Why Choose Our Outplacement Services',
      overviewText: 'Senior executive transitions require discretion, strategy, and a powerful network. Our executive outplacement service provides white-glove support to protect your reputation, accelerate your search, and position you for board-level and C-suite opportunities. We empower leaders to transform challenges into opportunities, leveraging their flexibility to adapt to critical situations and dynamically drive their careers forward.',
      
      benefitsTitle: 'Program Benefits',
      benefits: [
        'Unlimited executive coaching sessions',
        'C-suite network access and introductions',
        'Board positioning and advisory roles',
        'Confidential search process management',
        'Executive brand and reputation strategy',
        'Negotiation and compensation consulting'
      ],

      processTitle: 'Our Executive Process',
      processSteps: [
        { step: '1', title: 'Executive Assessment', desc: 'Comprehensive evaluation of your leadership brand, career goals, and market positioning, augmented by AI-driven insights for a competitive edge.' },
        { step: '2', title: 'Strategic Positioning', desc: 'Develop your executive narrative, optimize LinkedIn profiles with AI suggestions, and craft a targeted market strategy for maximum impact.' },
        { step: '3', title: 'Network Activation', desc: 'Leverage our C-suite network with personalized introductions and board opportunities.' },
        { step: '4', title: 'Landing & Integration', desc: 'Negotiate offers, ensure smooth transition, and provide 90-day post-placement support.' }
      ],

      focusAreasTitle: 'Key Focus Areas',
      focusAreas: [
        { icon: Shield, title: 'Reputation Management', desc: 'Protect and enhance your executive brand during transition' },
        { icon: Users, title: 'Network Access', desc: 'Direct access to our exclusive C-suite and board network' },
        { icon: TrendingUp, title: 'Strategic Positioning', desc: 'Position for CEO, board, or portfolio executive roles' },
        { icon: Award, title: 'Accelerated Landing', desc: 'Fast-track placements with personalized search strategy' }
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How long does executive outplacement typically take?', a: 'Executive placements average 4-6 months, though we provide support for up to 12-24 months. Our program includes unlimited coaching and network access throughout.' },
        { q: 'Is the process confidential?', a: 'Absolutely. Confidentiality is paramount for executive searches. We work discreetly and only share information with your explicit approval.' },
        { q: 'Do you help with board placements?', a: 'Yes, we specialize in board positioning for qualified executives, including governance training, board profile development, and introductions to board search firms.' },
        { q: 'What makes your executive network different?', a: 'Our network includes active C-suite executives, board members, PE partners, and executive search firms built over 65+ years. We make warm, strategic introductions.' }
      ],

      formTitle: 'Begin Your Executive Transition',
      formSubtitle: 'Tell us about your career goals and we\'ll create a customized executive transition plan.',
      submitButton: 'Request Executive Consultation',
      preferToTalk: 'Prefer to Talk?',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Outplacement', 'Outplacement Ejecutivo'],
      heroTitle: 'Outplacement Ejecutivo',
      heroSubtitle: 'Servicio Premium y Preparado para el Futuro para Líderes Senior',
      heroDescription: 'Apoyo personalizado 1-a-1 para líderes C-suite y senior, aprovechando análisis avanzados de IA y redes estratégicas para navegar con confianza su futuro.',
      getStarted: 'Agendar Consulta',
      
      stats: [
        { value: 95, suffix: '%', label: 'Éxito en Colocación', sub: 'Colocaciones C-suite en 6 meses' },
        { value: 25, suffix: '+', label: 'Años en Outplacement', sub: 'Experiencia comprobada desde 2000' },
        { value: 12, suffix: 'ms', label: 'Duración del Programa', sub: 'Hasta 24 meses disponibles' }
      ],

      overviewTitle: 'Por Qué Elegirnos',
      overviewText: 'Las transiciones de ejecutivos senior exigen discreción absoluta, estrategia refinada y acceso a redes de alto nivel. Nuestro servicio de outplacement ejecutivo ofrece acompañamiento personalizado de clase mundial para proteger su reputación, acelerar su búsqueda y posicionarle estratégicamente para oportunidades en consejos de administración y el nivel C-suite. Capacitamos a los líderes para transformar desafíos en oportunidades, aprovechando su agilidad para adaptarse a entornos complejos e impulsar dinámicamente sus trayectorias profesionales.',
      
      benefitsTitle: 'Beneficios del Programa',
      benefits: [
        'Sesiones ilimitadas de coaching ejecutivo',
        'Acceso a red C-suite e introducciones',
        'Posicionamiento en consejos y roles asesores',
        'Gestión confidencial del proceso de búsqueda',
        'Estrategia de marca y reputación ejecutiva',
        'Consultoría de negociación y compensación'
      ],

      processTitle: 'Nuestro Proceso Ejecutivo',
      processSteps: [
        { step: '1', title: 'Evaluación Ejecutiva', desc: 'Evaluación integral de tu marca de liderazgo, objetivos de carrera y posicionamiento de mercado, aumentada por insights de IA para una ventaja competitiva.' },
        { step: '2', title: 'Posicionamiento Estratégico', desc: 'Desarrolla tu narrativa ejecutiva, optimiza perfiles de LinkedIn con sugerencias de IA y crea una estrategia de mercado dirigida para un impacto máximo.' },
        { step: '3', title: 'Activación de Red', desc: 'Aprovecha nuestra red C-suite con introducciones personalizadas y oportunidades de consejos.' },
        { step: '4', title: 'Aterrizaje e Integración', desc: 'Negocia ofertas, asegura transición fluida y proporciona apoyo post-colocación de 90 días.' }
      ],

      focusAreasTitle: 'Áreas Clave de Enfoque',
      focusAreas: [
        { icon: Shield, title: 'Gestión de Reputación', desc: 'Protege y mejora tu marca ejecutiva durante la transición' },
        { icon: Users, title: 'Acceso a Red', desc: 'Acceso directo a nuestra red exclusiva C-suite y de consejos' },
        { icon: TrendingUp, title: 'Posicionamiento Estratégico', desc: 'Posiciónate para roles CEO, consejos o ejecutivo de portafolio' },
        { icon: Award, title: 'Colocación Acelerada', desc: 'Colocaciones aceleradas con estrategia de búsqueda personalizada' }
      ],

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Cuánto tiempo toma típicamente el outplacement ejecutivo?', a: 'Las colocaciones ejecutivas promedian 4-6 meses, aunque proporcionamos apoyo hasta 12-24 meses. Nuestro programa incluye coaching ilimitado y acceso a red durante todo el proceso.' },
        { q: '¿El proceso es confidencial?', a: 'Absolutamente. La confidencialidad es primordial para búsquedas ejecutivas. Trabajamos discretamente y solo compartimos información con tu aprobación explícita.' },
        { q: '¿Ayudan con colocaciones en consejos?', a: 'Sí, nos especializamos en posicionamiento de consejos para ejecutivos calificados, incluyendo capacitación en gobernanza, desarrollo de perfil de consejo e introducciones a firmas de búsqueda de consejos.' },
        { q: '¿Qué hace diferente a su red ejecutiva?', a: 'Nuestra red incluye ejecutivos C-suite activos, miembros de consejos, socios de PE y firmas de búsqueda ejecutiva construida durante 65+ años. Hacemos introducciones cálidas y estratégicas.' }
      ],

      formTitle: 'Comienza Tu Transición Ejecutiva',
      formSubtitle: 'Cuéntanos sobre tus objetivos de carrera y crearemos un plan de transición ejecutiva personalizado.',
      submitButton: 'Solicitar Consulta Ejecutiva',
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
        <title>{language === 'es' ? 'Shore - Outplacement Ejecutivo' : 'Shore - Executive Outplacement'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Outplacement Ejecutivo' : 'Shore - Executive Outplacement'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Outplacement Ejecutivo' : 'Shore - Executive Outplacement'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>

      <StickyCTABar scrollThreshold={600} variant="career" />
      <WhatsAppFloatButton phoneNumber="525559667342" />

      {/* Breadcrumbs */}
      <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-200/60 pt-20 backdrop-blur-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-blue-500/5"></div>
        <div className="max-w-7xl mx-auto px-6 py-4 relative z-10">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            {t.breadcrumb.map((crumb, index) => (
              <React.Fragment key={index}>
                {index > 0 && <ChevronRight className="w-4 h-4 text-slate-400" />}
                {index < t.breadcrumb.length - 1 ? (
                  <Link 
                    to={createPageUrl(crumb === 'Home' || crumb === 'Inicio' ? 'Home' : crumb === 'Solutions' || crumb === 'Soluciones' ? 'Home' : 'Outplacement')} 
                    className="hover:text-blue-600 transition-all duration-200 hover:underline underline-offset-4 relative group"
                  >
                    {crumb}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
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
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/4d0088f43_image.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950/90 via-amber-900/85 to-orange-950/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1] drop-shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-1000" style={{ fontFeatureSettings: '"ss01", "cv01"' }}>
            {t.heroTitle}
          </h1>
          <p className="text-2xl md:text-3xl text-amber-100/95 mb-4 font-light tracking-wide drop-shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-gradient-to-r from-amber-100/30 via-orange-100/30 to-amber-100/30 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
            {t.stats.map((stat, index) => (
              <div key={index} className="text-center group cursor-default">
                <div className="relative inline-block mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-amber-500/20 blur-2xl scale-150 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                  <div className="relative text-5xl md:text-6xl font-bold bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2500} />
                  </div>
                </div>
                <div className="text-slate-700 text-sm font-semibold tracking-wider uppercase mb-1.5 group-hover:text-amber-700 transition-colors duration-300">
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

          <div className="max-w-4xl mx-auto mb-16">
            <p className="text-lg text-gray-700 leading-relaxed text-center">
              {t.overviewText}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8">
            {t.benefits.map((benefit, index) => {
              const icons = [Shield, Users, TrendingUp, Award, Star, Zap];
              const Icon = icons[index % icons.length];
              return (
                <div key={index} className="text-center group cursor-default">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center group-hover:shadow-xl group-hover:shadow-amber-500/20 group-hover:scale-110 transition-all duration-300 border border-amber-200/50 group-hover:border-amber-300">
                    <Icon className="w-8 h-8 text-amber-600 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-900 transition-colors duration-300">{benefit}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 bg-gradient-to-br from-amber-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t.focusAreasTitle}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {t.focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div key={index} className="group bg-white rounded-2xl p-8 border border-amber-200 shadow-sm hover:shadow-2xl hover:shadow-amber-500/15 hover:border-amber-400 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-4 shadow-lg shadow-amber-500/30 group-hover:shadow-2xl group-hover:shadow-amber-500/40 group-hover:scale-110 transition-all duration-500">
                      <Icon className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors duration-300">{area.title}</h3>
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
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-slate-900 to-slate-900"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-4xl font-bold text-white mb-20 text-center">{t.processTitle}</h2>
          
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-[90px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
              {t.processSteps.map((step, index) => {
                const icons = [
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>,
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
                ];
                
                return (
                  <div key={index} className="flex flex-col items-center text-center group">
                    {/* Multi-ring glowing circle */}
                    <div className="relative mb-8">
                      {/* Outer glow rings */}
                      <div className="absolute inset-0 rounded-full bg-amber-500/10 blur-xl group-hover:bg-amber-500/20 transition-all duration-500" style={{ width: '180px', height: '180px', left: '-30px', top: '-30px' }}></div>
                      <div className="absolute inset-0 rounded-full border-2 border-amber-500/20 group-hover:border-amber-500/40 transition-all duration-500" style={{ width: '150px', height: '150px', left: '-15px', top: '-15px' }}></div>
                      <div className="absolute inset-0 rounded-full border-2 border-amber-500/30 group-hover:border-amber-500/50 transition-all duration-500" style={{ width: '135px', height: '135px', left: '-7.5px', top: '-7.5px' }}></div>
                      
                      {/* Main circle */}
                      <div className="relative w-[120px] h-[120px] rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-white shadow-2xl shadow-amber-500/50 group-hover:scale-105 transition-all duration-500 border-4 border-amber-400/30">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent"></div>
                        {icons[index]}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-300 transition-colors duration-300">{step.title}</h3>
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
              { titleEN: 'Professional & Manager Outplacement', titleES: 'Outplacement Profesional y Gerencial', descEN: 'Personalized coaching for mid-level professionals', descES: 'Coaching personalizado para profesionales de nivel medio', page: 'OutplacementProfessional', color: 'from-teal-500 to-teal-600' },
              { titleEN: 'Group Outplacement Programs', titleES: 'Programas de Outplacement Grupal', descEN: 'Scalable solutions for workforce transitions', descES: 'Soluciones escalables para transiciones de fuerza laboral', page: 'OutplacementGroup', color: 'from-blue-500 to-blue-600' }
            ].map((service, index) => (
              <div
                key={index}
                onClick={() => navigate(createPageUrl(service.page))}
                className="group bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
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
      <section className="py-24 bg-gradient-to-br from-amber-50 to-white">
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
                      className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">Email</label>
                    <Input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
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
                      className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Phone' : 'Teléfono'}</label>
                    <Input 
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Number of Affected Employees' : 'Número de Empleados Afectados'}</label>
                  <Input 
                    value={formData.affectedEmployees}
                    onChange={(e) => setFormData({...formData, affectedEmployees: e.target.value})}
                    placeholder={language === 'en' ? 'e.g., 10-50' : 'ej., 10-50'}
                    className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your situation' : 'Cuéntanos sobre tu situación'}</label>
                  <Textarea 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-white border-gray-300 text-gray-900 min-h-[120px] focus:border-blue-500"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold py-6 text-lg shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 hover:scale-[1.02] transition-all duration-300"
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
                  alt="Executive outplacement"
                  className="w-full h-[300px] object-contain hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="bg-gradient-to-br from-[#0F1B2E] to-[#1a2942] rounded-2xl p-6 border border-amber-500/20 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10 hover:border-amber-500/40 transition-all duration-500 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-amber-100 transition-colors duration-300">{t.preferToTalk}</h3>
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