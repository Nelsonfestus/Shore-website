import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronDown, ChevronRight, Phone, Mail, Users, TrendingUp, Award, Target, Globe, Zap } from 'lucide-react';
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

export default function OutplacementGrupal() {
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
    ? 'Shore: Programas grupales de outplacement. Soluciones escalables para reestructuración y transiciones masivas. Lanzamiento en 72 horas. 65+ años.'
    : 'Shore: Group outplacement programs. Scalable solutions for restructuring and mass transitions. Launch in 72 hours. 65+ years.';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      breadcrumb: ['Home', 'Solutions', 'Outplacement', 'Group Outplacement Programs'],
      heroTitle: 'Group Outplacement Programs',
      heroSubtitle: 'Essential Support for Career Transitions',
      heroDescription: 'Scalable programs for workforce restructuring and mass career transitions that protect your brand and support your people.',
      getStarted: 'Schedule Consultation',
      
      stats: [
        { value: 90, suffix: '%', label: 'Placement Success', sub: 'Participants land within 90 days' },
        { value: 25, suffix: '+', label: 'Years in Outplacement', sub: 'Proven expertise since 2000' },
        { value: 1000, suffix: '+', label: 'Scalability', sub: 'Support 10-1000+ employees' }
      ],

      overviewTitle: 'Why Choose Our Outplacement Services',
      overviewText: 'During workforce transitions, protecting your employer brand while strategically supporting departing employees is critical. Our group outplacement programs provide cost-effective, scalable, and AI-enhanced solutions that demonstrate care, reduce legal risk, and empower employees to successfully navigate modern career landscapes.',
      
      benefitsTitle: 'Program Benefits',
      benefits: [
        'Launch programs in 72 hours',
        'Scalable for any workforce size',
        'Weekly group sessions included',
        'Job matching platform access',
        'Peer support community',
        'Essential career transition tools'
      ],

      processTitle: 'Our Group Process',
      processSteps: [
        { step: '1', title: 'Rapid Deployment', desc: 'Launch comprehensive group program within 72 hours of approval with minimal setup.' },
        { step: '2', title: 'Group Workshops', desc: 'Weekly group sessions covering resume writing, job search, networking, and interviewing.' },
        { step: '3', title: 'Platform Access', desc: 'Access our self-service career hub, featuring AI-driven tools, up-to-date resources, intelligent job matching, and a comprehensive learning library for continuous skill development.' },
        { step: '4', title: 'Ongoing Support', desc: 'Peer support community, Q&A sessions, and progress tracking for 3-6 months.' }
      ],

      focusAreasTitle: 'Key Focus Areas',
      focusAreas: [
        { icon: Users, title: 'Group Workshops', desc: 'Weekly facilitated sessions on essential job search and career skills' },
        { icon: Globe, title: 'Digital Platform', desc: 'Self-service career hub with 24/7 access to tools and resources' },
        { icon: TrendingUp, title: 'Job Matching', desc: 'AI-powered job board with daily matches to relevant opportunities' },
        { icon: Award, title: 'Peer Community', desc: 'Connect with others in transition for support and networking' }
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How quickly can group programs be launched?', a: 'We can launch comprehensive group outplacement programs within 72 hours of approval. Our streamlined setup requires minimal coordination from your HR team.' },
        { q: 'What is the optimal group size?', a: 'Our programs scale from 10 to 1000+ employees. Group sessions work best with 15-30 participants, though we create multiple cohorts for larger transitions.' },
        { q: 'What support is included in group programs?', a: 'Group programs include weekly workshops, self-service career platform, job matching tools, peer community, resume templates, and group Q&A sessions with career coaches.' },
        { q: 'Can employees get individual coaching?', a: 'Group programs focus on workshops and self-service tools. For individual coaching, consider our Professional & Manager Outplacement program as an upgrade for select employees.' }
      ],

      formTitle: 'Plan Your Workforce Transition',
      formSubtitle: 'Tell us about your transition needs and we\'ll design a group outplacement solution.',
      submitButton: 'Request Group Program Consultation',
      preferToTalk: 'Prefer to Talk?',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Outplacement', 'Programas de Outplacement Grupal'],
      heroTitle: 'Programas de Outplacement Grupal',
      heroSubtitle: 'Apoyo Esencial para Transiciones Profesionales',
      heroDescription: 'Programas escalables para reestructuración de fuerza laboral y transiciones profesionales masivas que protegen tu marca y apoyan a tu gente.',
      getStarted: 'Agendar Consulta',
      
      stats: [
        { value: 90, suffix: '%', label: 'Éxito en Colocación', sub: 'Participantes consiguen en 90 días' },
        { value: 25, suffix: '+', label: 'Años en Outplacement', sub: 'Experiencia comprobada desde 2000' },
        { value: 1000, suffix: '+', label: 'Escalabilidad', sub: 'Apoyo de 10 a 1000+ empleados' }
      ],

      overviewTitle: 'Por Qué Elegirnos',
      overviewText: 'Durante las transiciones de capital humano, proteger la marca empleadora mientras se brinda apoyo estratégico a los colaboradores en salida es fundamental. Nuestros programas de outplacement grupal ofrecen soluciones costo-eficientes, escalables y potenciadas con IA que demuestran compromiso con las personas, mitigan riesgos legales y capacitan a los colaboradores para transitar exitosamente hacia nuevas oportunidades profesionales en el dinámico mercado actual.',
      
      benefitsTitle: 'Beneficios del Programa',
      benefits: [
        'Lanza programas en 72 horas',
        'Escalable para cualquier tamaño',
        'Sesiones grupales semanales incluidas',
        'Acceso a plataforma de matching',
        'Comunidad de apoyo entre pares',
        'Herramientas esenciales de transición'
      ],

      processTitle: 'Nuestro Proceso Grupal',
      processSteps: [
        { step: '1', title: 'Despliegue Rápido', desc: 'Lanza programa grupal integral en 72 horas de aprobación con configuración mínima.' },
        { step: '2', title: 'Talleres Grupales', desc: 'Sesiones grupales semanales cubriendo CV, búsqueda de empleo, networking y entrevistas.' },
        { step: '3', title: 'Acceso a Plataforma', desc: 'Accede a nuestro centro de carrera de autoservicio, que incluye herramientas impulsadas por IA, recursos actualizados, matching de empleos inteligente y una biblioteca de aprendizaje completa para el desarrollo continuo de habilidades.' },
        { step: '4', title: 'Apoyo Continuo', desc: 'Comunidad de apoyo entre pares, sesiones de Q&A y seguimiento de progreso por 3-6 meses.' }
      ],

      focusAreasTitle: 'Áreas Clave de Enfoque',
      focusAreas: [
        { icon: Users, title: 'Talleres Grupales', desc: 'Sesiones facilitadas semanales sobre búsqueda de empleo y habilidades de carrera' },
        { icon: Globe, title: 'Plataforma Digital', desc: 'Hub de carrera de autoservicio con acceso 24/7 a herramientas y recursos' },
        { icon: TrendingUp, title: 'Matching de Empleos', desc: 'Bolsa de trabajo con IA con coincidencias diarias a oportunidades relevantes' },
        { icon: Award, title: 'Comunidad de Pares', desc: 'Conecta con otros en transición para apoyo y networking' }
      ],

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Qué tan rápido se pueden lanzar programas grupales?', a: 'Podemos lanzar programas grupales de outplacement integrales en 72 horas de aprobación. Nuestra configuración simplificada requiere coordinación mínima de tu equipo de RH.' },
        { q: '¿Cuál es el tamaño óptimo del grupo?', a: 'Nuestros programas escalan de 10 a 1000+ empleados. Las sesiones grupales funcionan mejor con 15-30 participantes, aunque creamos múltiples cohortes para transiciones más grandes.' },
        { q: '¿Qué apoyo incluyen los programas grupales?', a: 'Los programas grupales incluyen talleres semanales, plataforma de carrera de autoservicio, herramientas de matching de empleos, comunidad de pares, plantillas de CV y sesiones grupales de Q&A con coaches.' },
        { q: '¿Los empleados pueden obtener coaching individual?', a: 'Los programas grupales se enfocan en talleres y herramientas de autoservicio. Para coaching individual, considera nuestro programa de Outplacement Profesional y Gerencial como mejora para empleados seleccionados.' }
      ],

      formTitle: 'Planifica Tu Transición de Fuerza Laboral',
      formSubtitle: 'Cuéntanos sobre tus necesidades de transición y diseñaremos una solución de outplacement grupal.',
      submitButton: 'Solicitar Consulta de Programa Grupal',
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
        <title>{language === 'es' ? 'Shore - Outplacement Grupal' : 'Shore - Group Outplacement'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Outplacement Grupal' : 'Shore - Group Outplacement'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Outplacement Grupal' : 'Shore - Group Outplacement'} />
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
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/872c5e376_image.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/90 via-blue-900/85 to-indigo-950/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1] drop-shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-1000" style={{ fontFeatureSettings: '"ss01", "cv01"' }}>
            {t.heroTitle}
          </h1>
          <p className="text-2xl md:text-3xl text-blue-100/95 mb-4 font-light tracking-wide drop-shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-gradient-to-r from-blue-100/30 via-indigo-100/30 to-blue-100/30 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
            {t.stats.map((stat, index) => (
              <div key={index} className="text-center group cursor-default">
                <div className="relative inline-block mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 blur-2xl scale-150 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                  <div className="relative text-5xl md:text-6xl font-bold bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2500} />
                  </div>
                </div>
                <div className="text-slate-700 text-sm font-semibold tracking-wider uppercase mb-1.5 group-hover:text-blue-700 transition-colors duration-300">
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
              const icons = [Zap, Users, TrendingUp, Globe, Award, Target];
              const Icon = icons[index % icons.length];
              return (
                <div key={index} className="text-center group cursor-default">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center group-hover:shadow-xl group-hover:shadow-blue-500/20 group-hover:scale-110 transition-all duration-300 border border-blue-200/50 group-hover:border-blue-300">
                    <Icon className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-900 transition-colors duration-300">{benefit}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t.focusAreasTitle}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {t.focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div key={index} className="group bg-white rounded-2xl p-8 border border-blue-200 shadow-sm hover:shadow-2xl hover:shadow-blue-500/15 hover:border-blue-400 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30 group-hover:shadow-2xl group-hover:shadow-blue-500/40 group-hover:scale-110 transition-all duration-500">
                      <Icon className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors duration-300">{area.title}</h3>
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
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-slate-900"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-4xl font-bold text-white mb-20 text-center">{t.processTitle}</h2>
          
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-[90px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
              {t.processSteps.map((step, index) => {
                const icons = [
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                ];
                
                return (
                  <div key={index} className="flex flex-col items-center text-center group">
                    {/* Multi-ring glowing circle */}
                    <div className="relative mb-8">
                      {/* Outer glow rings */}
                      <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-xl group-hover:bg-blue-500/20 transition-all duration-500" style={{ width: '180px', height: '180px', left: '-30px', top: '-30px' }}></div>
                      <div className="absolute inset-0 rounded-full border-2 border-blue-500/20 group-hover:border-blue-500/40 transition-all duration-500" style={{ width: '150px', height: '150px', left: '-15px', top: '-15px' }}></div>
                      <div className="absolute inset-0 rounded-full border-2 border-blue-500/30 group-hover:border-blue-500/50 transition-all duration-500" style={{ width: '135px', height: '135px', left: '-7.5px', top: '-7.5px' }}></div>
                      
                      {/* Main circle */}
                      <div className="relative w-[120px] h-[120px] rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-2xl shadow-blue-500/50 group-hover:scale-105 transition-all duration-500 border-4 border-blue-400/30">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent"></div>
                        {icons[index]}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300">{step.title}</h3>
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
              { titleEN: 'Executive Outplacement', titleES: 'Outplacement Ejecutivo', descEN: 'Premium service for C-suite and senior leaders', descES: 'Servicio premium para líderes C-suite y senior', page: 'OutplacementEjecutivo', color: 'from-amber-500 to-amber-600' },
              { titleEN: 'Professional & Manager Outplacement', titleES: 'Outplacement Profesional y Gerencial', descEN: 'Personalized coaching for mid-level professionals', descES: 'Coaching personalizado para profesionales de nivel medio', page: 'OutplacementProfessional', color: 'from-teal-500 to-teal-600' }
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
      <section className="py-24 bg-gradient-to-br from-blue-50 to-white">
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
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-6 text-lg shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:scale-[1.02] transition-all duration-300"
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
                  alt="Group outplacement"
                  className="w-full h-[300px] object-contain hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="bg-gradient-to-br from-[#0F1B2E] to-[#1a2942] rounded-2xl p-6 border border-blue-500/20 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-500/40 transition-all duration-500 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-100 transition-colors duration-300">{t.preferToTalk}</h3>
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