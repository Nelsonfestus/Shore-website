import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronDown, ChevronRight, Phone, Mail, Star, Quote, Target, Users, TrendingUp, Award, Sparkles, Briefcase } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { Helmet } from 'react-helmet-async';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="group border border-emerald-200/30 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-xl hover:shadow-emerald-500/10 hover:border-emerald-400 transition-all duration-500 hover:scale-[1.01] relative">
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/5 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-10 w-full flex items-center justify-between p-6 text-left hover:bg-emerald-50/30 transition-colors duration-300"
      >
        <span className="font-semibold text-slate-900 pr-4 text-lg group-hover:text-emerald-800 transition-colors duration-300">{question}</span>
        <ChevronDown className={`w-5 h-5 text-slate-500 group-hover:text-emerald-600 flex-shrink-0 transition-all duration-300 ${isOpen ? 'rotate-180' : ''}`} />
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

export default function ExecutiveCoaching() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });

  const metaDescription = language === 'es'
    ? 'Shore: Coaching ejecutivo personalizado. Desarrollo de líderes C-suite y alta dirección. Transformación de liderazgo comprobada. 65+ años.'
    : 'Shore: Personalized executive coaching. C-suite and senior leadership development. Proven leadership transformation. 65+ years.';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      breadcrumb: ['Home', 'Solutions', 'Leadership Development', 'Executive Coaching'],
      heroTitle: 'Executive Coaching',
      heroSubtitle: 'Unlock Strategic Leadership Potential',
      heroDescription: 'Transform senior leaders through personalized 1-on-1 coaching that accelerates impact, influence, and strategic thinking.',
      getStarted: 'Schedule Consultation',
      
      stats: [
        { value: 92, suffix: '%', label: 'Achieve Goals', sub: 'Within 6 months of coaching' },
        { value: 45, suffix: '%', label: 'Productivity Increase', sub: 'For coached executives' },
        { value: 86, suffix: '%', label: 'Client Satisfaction', sub: 'Exceeds expectations' }
      ],

      overviewTitle: 'Why Choose Our Coaching Services',
      overviewText: 'In today\'s complex business environment, executive leaders face unprecedented challenges. Our executive coaching provides a confidential, strategic partnership that helps C-suite and senior leaders navigate complexity, enhance their leadership presence, and drive organizational transformation.',
      
      benefitsTitle: 'Coaching Benefits',
      benefits: [
        'Accelerate decision-making effectiveness',
        'Enhance strategic thinking and vision',
        'Improve leadership presence and influence',
        'Navigate organizational change successfully',
        'Build high-performing teams',
        'Achieve work-life integration'
      ],

      processTitle: 'Our Coaching Process',
      processSteps: [
        { step: '1', title: 'Discovery & Assessment', desc: 'Deep dive into leadership style, challenges, and aspirations through assessments and interviews.' },
        { step: '2', title: 'Goal Setting', desc: 'Define clear, measurable objectives aligned with business priorities and personal growth.' },
        { step: '3', title: 'Coaching Sessions', desc: 'Regular 1-on-1 sessions with certified executive coaches using proven methodologies.' },
        { step: '4', title: 'Sustained Results', desc: 'Ongoing support, accountability, and measurement to ensure lasting transformation.' }
      ],

      focusAreasTitle: 'Key Focus Areas',
      focusAreas: [
        { icon: Target, title: 'Strategic Vision', desc: 'Develop compelling vision and long-term strategic thinking capabilities' },
        { icon: Users, title: 'Executive Presence', desc: 'Enhance influence, gravitas, and leadership brand at the highest levels' },
        { icon: TrendingUp, title: 'Change Leadership', desc: 'Lead transformations with confidence and inspire others through ambiguity' },
        { icon: Award, title: 'Performance Excellence', desc: 'Optimize personal effectiveness and drive measurable business results' }
      ],

      testimonialsTitle: 'Client Success Stories',
      testimonials: [
        {
          quote: 'The executive coaching helped me transform my leadership approach during a critical merger. The insights were game-changing.',
          author: 'CEO',
          company: 'Fortune 500 Technology Company'
        },
        {
          quote: 'My coach helped me navigate the transition to CEO with confidence and clarity. Invaluable support at a pivotal moment.',
          author: 'Chief Executive Officer',
          company: 'Global Financial Services'
        }
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How long does executive coaching typically last?', a: 'Most executive coaching engagements run 6-12 months, with sessions every 2-3 weeks. The duration is customized based on your goals and needs.' },
        { q: 'Who are your executive coaches?', a: 'Our coaches are certified professionals with extensive C-suite experience, advanced credentials (ICF, CCE), and deep expertise in leadership development.' },
        { q: 'Is coaching confidential?', a: 'Absolutely. All coaching conversations are strictly confidential. We may share progress updates with sponsors only with your explicit permission.' },
        { q: 'How do you measure coaching success?', a: 'We use 360-degree feedback, goal achievement metrics, stakeholder interviews, and business impact measures to track progress and ROI.' }
      ],

      formTitle: 'Begin Your Leadership Journey',
      formSubtitle: 'Tell us about your coaching needs and we\'ll match you with the right executive coach.',
      submitButton: 'Request Coaching Consultation',
      preferToTalk: 'Prefer to Talk?',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Desarrollo de Liderazgo', 'Coaching Ejecutivo'],
      heroTitle: 'Coaching Ejecutivo',
      heroSubtitle: 'Desbloquea el Potencial de Liderazgo Estratégico',
      heroDescription: 'Transforma líderes senior a través de coaching personalizado 1-a-1 que acelera impacto, influencia y pensamiento estratégico.',
      getStarted: 'Agendar Consulta',
      
      stats: [
        { value: 92, suffix: '%', label: 'Logran Objetivos', sub: 'Dentro de 6 meses de coaching' },
        { value: 45, suffix: '%', label: 'Aumento de Productividad', sub: 'Para ejecutivos con coaching' },
        { value: 86, suffix: '%', label: 'Satisfacción del Cliente', sub: 'Supera expectativas' }
      ],

      overviewTitle: 'Por Qué Elegirnos',
      overviewText: 'En el complejo entorno empresarial actual, los líderes ejecutivos enfrentan desafíos sin precedentes. Nuestro coaching ejecutivo proporciona una asociación estratégica confidencial que ayuda a líderes de C-suite y senior a navegar la complejidad, mejorar su presencia de liderazgo e impulsar la transformación organizacional.',
      
      benefitsTitle: 'Beneficios del Coaching',
      benefits: [
        'Acelerar efectividad en toma de decisiones',
        'Mejorar pensamiento estratégico y visión',
        'Aumentar presencia e influencia de liderazgo',
        'Navegar cambio organizacional exitosamente',
        'Construir equipos de alto rendimiento',
        'Lograr integración trabajo-vida'
      ],

      processTitle: 'Nuestro Proceso de Coaching',
      processSteps: [
        { step: '1', title: 'Descubrimiento y Evaluación', desc: 'Inmersión profunda en estilo de liderazgo, desafíos y aspiraciones a través de evaluaciones y entrevistas.' },
        { step: '2', title: 'Establecimiento de Objetivos', desc: 'Definir objetivos claros y medibles alineados con prioridades del negocio y crecimiento personal.' },
        { step: '3', title: 'Sesiones de Coaching', desc: 'Sesiones regulares 1-a-1 con coaches ejecutivos certificados usando metodologías probadas.' },
        { step: '4', title: 'Resultados Sostenidos', desc: 'Apoyo continuo, responsabilidad y medición para asegurar transformación duradera.' }
      ],

      focusAreasTitle: 'Áreas Clave de Enfoque',
      focusAreas: [
        { icon: Target, title: 'Visión Estratégica', desc: 'Desarrollar visión convincente y capacidades de pensamiento estratégico a largo plazo' },
        { icon: Users, title: 'Presencia Ejecutiva', desc: 'Mejorar influencia, gravitas y marca de liderazgo en los niveles más altos' },
        { icon: TrendingUp, title: 'Liderazgo del Cambio', desc: 'Liderar transformaciones con confianza e inspirar a otros a través de la ambigüedad' },
        { icon: Award, title: 'Excelencia en Desempeño', desc: 'Optimizar efectividad personal e impulsar resultados empresariales medibles' }
      ],

      testimonialsTitle: 'Historias de Éxito de Clientes',
      testimonials: [
        {
          quote: 'El coaching ejecutivo me ayudó a transformar mi enfoque de liderazgo durante una fusión crítica. Los insights fueron revolucionarios.',
          author: 'CEO',
          company: 'Empresa de Tecnología Fortune 500'
        },
        {
          quote: 'Mi coach me ayudó a navegar la transición a CEO con confianza y claridad. Apoyo invaluable en un momento crucial.',
          author: 'Director Ejecutivo',
          company: 'Servicios Financieros Globales'
        }
      ],

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Cuánto dura típicamente el coaching ejecutivo?', a: 'La mayoría de los compromisos de coaching ejecutivo duran 6-12 meses, con sesiones cada 2-3 semanas. La duración se personaliza según tus objetivos y necesidades.' },
        { q: '¿Quiénes son sus coaches ejecutivos?', a: 'Nuestros coaches son profesionales certificados con amplia experiencia en C-suite, credenciales avanzadas (ICF, CCE) y profunda experiencia en desarrollo de liderazgo.' },
        { q: '¿El coaching es confidencial?', a: 'Absolutamente. Todas las conversaciones de coaching son estrictamente confidenciales. Podemos compartir actualizaciones de progreso con patrocinadores solo con tu permiso explícito.' },
        { q: '¿Cómo miden el éxito del coaching?', a: 'Utilizamos retroalimentación 360 grados, métricas de logro de objetivos, entrevistas con stakeholders y medidas de impacto empresarial para rastrear progreso y ROI.' }
      ],

      formTitle: 'Comienza Tu Viaje de Liderazgo',
      formSubtitle: 'Cuéntanos sobre tus necesidades de coaching y te emparejaremos con el coach ejecutivo adecuado.',
      submitButton: 'Solicitar Consulta de Coaching',
      preferToTalk: '¿Prefieres Hablar?',
      responseTime: 'Respondemos en 24 horas'
    }
  };

  const t = content[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(language === 'en' ? 'Thank you! We will contact you within 24 hours.' : '¡Gracias! Te contactaremos en 24 horas.');
    setFormData({ fullName: '', email: '', company: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{language === 'es' ? 'Shore - Coaching Ejecutivo' : 'Shore - Executive Coaching'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Coaching Ejecutivo' : 'Shore - Executive Coaching'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Coaching Ejecutivo' : 'Shore - Executive Coaching'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>

      <StickyCTABar scrollThreshold={600} />
      <WhatsAppFloatButton phoneNumber="15551234567" />

      {/* Breadcrumbs */}
      <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-200/60 pt-20 backdrop-blur-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-emerald-500/5"></div>
        <div className="max-w-7xl mx-auto px-6 py-4 relative z-10">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            {t.breadcrumb.map((crumb, index) => (
              <React.Fragment key={index}>
                {index > 0 && <ChevronRight className="w-4 h-4 text-slate-400" />}
                {index < t.breadcrumb.length - 1 ? (
                  <Link 
                    to={createPageUrl(crumb === 'Home' || crumb === 'Inicio' ? 'Home' : crumb === 'Solutions' || crumb === 'Soluciones' ? 'Home' : 'LeadershipDevelopment')} 
                    className="hover:text-emerald-600 transition-all duration-200 hover:underline underline-offset-4 relative group"
                  >
                    {crumb}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-300"></span>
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
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/3410228ec_image.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/85 via-emerald-800/80 to-teal-900/85"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.heroTitle}
          </h1>
          <p className="text-2xl text-white/95 mb-3 font-light tracking-wide drop-shadow-lg">
            {t.heroSubtitle}
          </p>
          <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            {t.heroDescription}
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            {t.overviewTitle}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8">
            {t.benefits.map((benefit, index) => {
              const icons = [Target, Users, TrendingUp, Award, Sparkles, Briefcase];
              const Icon = icons[index % icons.length];
              return (
                <div key={index} className="text-center group cursor-default">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center group-hover:shadow-xl group-hover:shadow-emerald-500/20 group-hover:scale-110 transition-all duration-300 border border-emerald-200/50 group-hover:border-emerald-300">
                    <Icon className="w-8 h-8 text-emerald-600 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-900 transition-colors duration-300">{benefit}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t.focusAreasTitle}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {t.focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div key={index} className="group bg-white rounded-2xl p-8 border border-emerald-200 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/15 hover:border-emerald-400 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/30 group-hover:shadow-2xl group-hover:shadow-emerald-500/40 group-hover:scale-110 transition-all duration-500">
                      <Icon className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors duration-300">{area.title}</h3>
                    <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">{area.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-gradient-to-br from-white via-emerald-50/30 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">{t.processTitle}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.processSteps.map((step, index) => (
              <div key={index} className="text-center group cursor-default">
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-500/30 group-hover:shadow-2xl group-hover:shadow-emerald-500/50 group-hover:scale-110 transition-all duration-500">
                  {step.step}
                  <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  <div className="absolute -inset-1 rounded-2xl bg-emerald-400/30 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors duration-300">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            {language === 'en' ? 'Explore Other Leadership Development Services' : 'Explora Otros Servicios de Desarrollo de Liderazgo'}
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { titleEN: 'Leadership Training Programs', titleES: 'Programas de Formación de Líderes', descEN: 'Comprehensive workshops for critical competencies', descES: 'Talleres integrales para competencias críticas', page: 'LeadershipDevelopmentTraining', color: 'from-blue-500 to-blue-600' },
              { titleEN: 'Change Management', titleES: 'Manejo del Cambio', descEN: 'Navigate transformation with confidence', descES: 'Navega la transformación con confianza', page: 'LeadershipDevelopmentChangeManagement', color: 'from-blue-500 to-blue-600' },
              { titleEN: 'Professional Development', titleES: 'Desarrollo Profesional', descEN: 'Elevate skills and career growth', descES: 'Eleva habilidades y crecimiento profesional', page: 'LeadershipDevelopmentProfessional', color: 'from-teal-500 to-teal-600' },
              { titleEN: 'Growth Plans & Succession', titleES: 'Planes de Crecimiento y Sucesión', descEN: 'Build leadership pipelines and retain talent', descES: 'Construye pipelines de liderazgo y retén talento', page: 'LeadershipDevelopmentGrowthPlans', color: 'from-amber-500 to-amber-600' },
              { titleEN: 'Shore University (LMS)', titleES: 'Shore University (LMS)', descEN: 'World-class learning platform', descES: 'Plataforma de aprendizaje de clase mundial', page: 'LeadershipDevelopmentShoreUniversity', color: 'from-indigo-500 to-indigo-600' },
              { titleEN: 'Strategic Onboarding', titleES: 'Onboarding Estratégico', descEN: 'Accelerate new leader success', descES: 'Acelera el éxito de nuevos líderes', page: 'LeadershipDevelopmentStrategicOnboarding', color: 'from-cyan-500 to-cyan-600' }
            ].map((service, index) => (
              <div
                key={index}
                onClick={() => navigate(createPageUrl(service.page))}
                className="group bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-gray-200 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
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
      <section className="py-24 bg-gradient-to-br from-emerald-50 to-white">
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
                      className="bg-white border-gray-300 text-gray-900 focus:border-emerald-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">Email</label>
                    <Input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-emerald-500"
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
                      className="bg-white border-gray-300 text-gray-900 focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Phone' : 'Teléfono'}</label>
                    <Input 
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your coaching needs' : 'Cuéntanos sobre tus necesidades de coaching'}</label>
                  <Textarea 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-white border-gray-300 text-gray-900 min-h-[120px] focus:border-emerald-500"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-6 text-lg shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:scale-[1.02] transition-all duration-300"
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
                  alt="Executive coaching"
                  className="w-full h-[300px] object-contain hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="bg-gradient-to-br from-[#0F1B2E] to-[#1a2942] rounded-2xl p-6 border border-emerald-500/20 shadow-xl hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-500/40 transition-all duration-500 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-emerald-100 transition-colors duration-300">{t.preferToTalk}</h3>
                  <div className="space-y-4">
                    <a href="tel:+525550898851" className="flex items-center gap-4 text-gray-300 hover:text-white transition-all duration-300 group/link">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover/link:bg-emerald-500/30 group-hover/link:scale-110 transition-all duration-300">
                        <Phone className="w-5 h-5 text-emerald-400 group-hover/link:scale-110 transition-transform duration-300" />
                      </div>
                      <span className="group-hover/link:translate-x-1 transition-transform duration-300">+52 (55) 5089 8851</span>
                    </a>
                    <a href="mailto:info@shore.com.mx" className="flex items-center gap-4 text-gray-300 hover:text-white transition-all duration-300 group/link">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover/link:bg-emerald-500/30 group-hover/link:scale-110 transition-all duration-300">
                        <Mail className="w-5 h-5 text-emerald-400 group-hover/link:scale-110 transition-transform duration-300" />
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