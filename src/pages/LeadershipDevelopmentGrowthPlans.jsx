import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronDown, ChevronRight, Phone, Mail, Star, Quote, TrendingUp, Target, Award, Users, Briefcase, Compass } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-amber-200/30 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-amber-300 transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-amber-50/30 transition-colors"
      >
        <span className="font-semibold text-slate-900 pr-4 text-lg">{question}</span>
        <ChevronDown className={`w-5 h-5 text-slate-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <p className="px-6 pb-6 text-slate-600 leading-relaxed text-base">{answer}</p>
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

export default function GrowthPlansSuccession() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      breadcrumb: ['Home', 'Solutions', 'Leadership Development', 'Growth Plans & Succession'],
      heroTitle: 'Growth Plans & Succession',
      heroSubtitle: 'Retain Top Talent Through Strategic Development',
      heroDescription: 'Align individual growth with organizational objectives to improve retention, build leadership pipelines, and ensure business continuity.',
      getStarted: 'Build Your Pipeline',
      
      stats: [
        { value: 65, suffix: '%', label: 'Retention Improvement', sub: 'For employees with growth plans' },
        { value: 78, suffix: '%', label: 'Internal Promotions', sub: 'From succession planning' },
        { value: 90, suffix: '%', label: 'Critical Role Coverage', sub: 'Succession readiness achieved' }
      ],

      componentsTitle: 'Key Program Components',
      components: [
        { icon: Target, title: 'High-Potential Identification', desc: 'Systematic process to identify future leaders using assessments, performance data, and potential indicators' },
        { icon: Compass, title: 'Individual Development Plans', desc: 'Personalized roadmaps that align individual aspirations with organizational needs and succession requirements' },
        { icon: TrendingUp, title: 'Succession Readiness', desc: 'Structured approach to prepare successors for critical roles with targeted development and exposure' },
        { icon: Award, title: 'Career Pathway Mapping', desc: 'Clear visualization of career progression options and requirements to inspire and guide talent' }
      ],

      approachTitle: 'Our Succession Planning Approach',
      approaches: [
        { title: 'Talent Review Process', desc: 'Calibrated discussions to assess talent bench strength, identify high-potentials, and address succession gaps' },
        { title: 'Succession Risk Analysis', desc: 'Evaluate business continuity risk for critical roles and develop mitigation strategies' },
        { title: 'Development Acceleration', desc: 'Targeted experiences, stretch assignments, and coaching to accelerate readiness for key roles' },
        { title: 'Retention Strategies', desc: 'Proactive engagement and development to retain high-performers and critical talent' },
        { title: 'Internal Mobility', desc: 'Create opportunities for lateral and upward movement to maximize talent utilization' },
        { title: 'Progress Tracking', desc: 'Regular reviews and adjustments to development plans and succession readiness' }
      ],

      processTitle: 'Implementation Process',
      processSteps: [
        { step: '1', title: 'Critical Role Identification', desc: 'Define mission-critical positions and assess succession risk and business impact.' },
        { step: '2', title: 'Talent Assessment', desc: 'Evaluate potential successors using competency models, assessments, and performance data.' },
        { step: '3', title: 'Development Planning', desc: 'Create individual development plans with experiences, training, and coaching for readiness.' },
        { step: '4', title: 'Ongoing Calibration', desc: 'Regular talent reviews, progress monitoring, and plan adjustments to ensure pipeline health.' }
      ],

      testimonialsTitle: 'Client Success Stories',
      testimonials: [
        {
          quote: 'The succession planning program helped us identify and develop our next generation of leaders. Our internal promotion rate increased 50% and retention improved significantly.',
          author: 'Chief Human Resources Officer',
          company: 'Global Financial Services'
        },
        {
          quote: 'Having clear growth plans transformed employee engagement. People now see a future here, and we have a robust pipeline for all critical roles.',
          author: 'VP of Talent',
          company: 'Technology Company'
        }
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'What roles should be included in succession planning?', a: 'Start with C-suite and mission-critical leadership roles, then expand to key technical experts and high-impact positions based on business risk and talent scarcity.' },
        { q: 'How do you identify high-potential employees?', a: 'We use a combination of performance track record, leadership assessments, behavioral interviews, 360-degree feedback, and potential indicators like learning agility and aspiration.' },
        { q: 'How long does it take to build succession readiness?', a: 'Typically 18-36 months to develop a successor from high-potential to ready-now status, depending on the role complexity and individual starting point.' },
        { q: 'Should succession plans be transparent?', a: 'Best practice is to be transparent about the process and individual development plans, while maintaining confidentiality about specific succession decisions until appropriate timing.' }
      ],

      formTitle: 'Secure Your Leadership Pipeline',
      formSubtitle: 'Tell us about your succession planning needs and we\'ll design a comprehensive solution.',
      submitButton: 'Request Succession Planning Consultation',
      preferToTalk: 'Prefer to Talk?',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Desarrollo de Liderazgo', 'Planes de Crecimiento y Sucesión'],
      heroTitle: 'Planes de Crecimiento y Sucesión',
      heroSubtitle: 'Retén Talento Superior a Través del Desarrollo Estratégico',
      heroDescription: 'Alinea el crecimiento individual con objetivos organizacionales para mejorar la retención, construir pipelines de liderazgo y asegurar continuidad empresarial.',
      getStarted: 'Construye Tu Pipeline',
      
      stats: [
        { value: 65, suffix: '%', label: 'Mejora de Retención', sub: 'Para empleados con planes de crecimiento' },
        { value: 78, suffix: '%', label: 'Promociones Internas', sub: 'De planificación de sucesión' },
        { value: 90, suffix: '%', label: 'Cobertura de Roles Críticos', sub: 'Disponibilidad de sucesión lograda' }
      ],

      componentsTitle: 'Componentes Clave del Programa',
      components: [
        { icon: Target, title: 'Identificación de Alto Potencial', desc: 'Proceso sistemático para identificar futuros líderes usando evaluaciones, datos de desempeño e indicadores de potencial' },
        { icon: Compass, title: 'Planes de Desarrollo Individual', desc: 'Hojas de ruta personalizadas que alinean aspiraciones individuales con necesidades organizacionales y requisitos de sucesión' },
        { icon: TrendingUp, title: 'Disponibilidad de Sucesión', desc: 'Enfoque estructurado para preparar sucesores para roles críticos con desarrollo dirigido y exposición' },
        { icon: Award, title: 'Mapeo de Trayectorias Profesionales', desc: 'Visualización clara de opciones de progresión profesional y requisitos para inspirar y guiar talento' }
      ],

      approachTitle: 'Nuestro Enfoque de Planificación de Sucesión',
      approaches: [
        { title: 'Proceso de Revisión de Talento', desc: 'Discusiones calibradas para evaluar fortaleza del banco de talento, identificar alto potencial y abordar brechas de sucesión' },
        { title: 'Análisis de Riesgo de Sucesión', desc: 'Evaluar riesgo de continuidad empresarial para roles críticos y desarrollar estrategias de mitigación' },
        { title: 'Aceleración de Desarrollo', desc: 'Experiencias dirigidas, asignaciones de estiramiento y coaching para acelerar disponibilidad para roles clave' },
        { title: 'Estrategias de Retención', desc: 'Compromiso proactivo y desarrollo para retener alto desempeño y talento crítico' },
        { title: 'Movilidad Interna', desc: 'Crear oportunidades para movimiento lateral y ascendente para maximizar utilización de talento' },
        { title: 'Seguimiento de Progreso', desc: 'Revisiones regulares y ajustes a planes de desarrollo y disponibilidad de sucesión' }
      ],

      processTitle: 'Proceso de Implementación',
      processSteps: [
        { step: '1', title: 'Identificación de Roles Críticos', desc: 'Definir posiciones críticas para la misión y evaluar riesgo de sucesión e impacto empresarial.' },
        { step: '2', title: 'Evaluación de Talento', desc: 'Evaluar sucesores potenciales usando modelos de competencia, evaluaciones y datos de desempeño.' },
        { step: '3', title: 'Planificación de Desarrollo', desc: 'Crear planes de desarrollo individual con experiencias, capacitación y coaching para disponibilidad.' },
        { step: '4', title: 'Calibración Continua', desc: 'Revisiones regulares de talento, monitoreo de progreso y ajustes de planes para asegurar salud del pipeline.' }
      ],

      testimonialsTitle: 'Historias de Éxito de Clientes',
      testimonials: [
        {
          quote: 'El programa de planificación de sucesión nos ayudó a identificar y desarrollar nuestra próxima generación de líderes. Nuestra tasa de promoción interna aumentó 50% y la retención mejoró significativamente.',
          author: 'Director de Recursos Humanos',
          company: 'Servicios Financieros Globales'
        },
        {
          quote: 'Tener planes de crecimiento claros transformó el compromiso de los empleados. La gente ahora ve un futuro aquí, y tenemos un pipeline robusto para todos los roles críticos.',
          author: 'VP de Talento',
          company: 'Empresa de Tecnología'
        }
      ],

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Qué roles deben incluirse en la planificación de sucesión?', a: 'Comienza con C-suite y roles de liderazgo críticos para la misión, luego expande a expertos técnicos clave y posiciones de alto impacto basados en riesgo empresarial y escasez de talento.' },
        { q: '¿Cómo identifican empleados de alto potencial?', a: 'Utilizamos una combinación de historial de desempeño, evaluaciones de liderazgo, entrevistas conductuales, retroalimentación 360 grados e indicadores de potencial como agilidad de aprendizaje y aspiración.' },
        { q: '¿Cuánto tiempo toma construir disponibilidad de sucesión?', a: 'Típicamente 18-36 meses para desarrollar un sucesor de alto potencial a estado listo-ahora, dependiendo de la complejidad del rol y punto de partida individual.' },
        { q: '¿Deberían ser transparentes los planes de sucesión?', a: 'La mejor práctica es ser transparente sobre el proceso y planes de desarrollo individual, mientras se mantiene confidencialidad sobre decisiones específicas de sucesión hasta el momento apropiado.' }
      ],

      formTitle: 'Asegura Tu Pipeline de Liderazgo',
      formSubtitle: 'Cuéntanos sobre tus necesidades de planificación de sucesión y diseñaremos una solución integral.',
      submitButton: 'Solicitar Consulta de Planificación de Sucesión',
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
      <StickyCTABar scrollThreshold={600} />
      <WhatsAppFloatButton phoneNumber="15551234567" />

      {/* Breadcrumbs */}
      <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-200/60 pt-20 backdrop-blur-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-transparent to-amber-500/5"></div>
        <div className="max-w-7xl mx-auto px-6 py-4 relative z-10">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            {t.breadcrumb.map((crumb, index) => (
              <React.Fragment key={index}>
                {index > 0 && <ChevronRight className="w-4 h-4 text-slate-400" />}
                {index < t.breadcrumb.length - 1 ? (
                  <Link 
                    to={createPageUrl(crumb === 'Home' || crumb === 'Inicio' ? 'Home' : crumb === 'Solutions' || crumb === 'Soluciones' ? 'Home' : 'LeadershipDevelopment')} 
                    className="hover:text-amber-600 transition-all duration-200 hover:underline underline-offset-4 relative group"
                  >
                    {crumb}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 group-hover:w-full transition-all duration-300"></span>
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
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/927ffb08c_image.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/85 via-amber-800/80 to-orange-900/85"></div>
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

      {/* Components */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            {t.componentsTitle}
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {t.components.map((component, index) => {
              const Icon = component.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-8 border border-amber-200 shadow-sm hover:shadow-lg hover:shadow-amber-500/10 hover:border-amber-300 transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-4 shadow-lg shadow-amber-500/30">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{component.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{component.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-24 bg-gradient-to-br from-amber-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t.approachTitle}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.approaches.map((approach, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-amber-200 hover:shadow-lg hover:shadow-amber-500/10 hover:border-amber-300 hover:scale-[1.02] transition-all duration-300">
                <h3 className="font-bold text-gray-900 text-base mb-2">{approach.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{approach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">{t.processTitle}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-amber-500 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-500/30">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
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
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { titleEN: 'Executive Coaching', titleES: 'Coaching Ejecutivo', descEN: 'One-on-one leadership transformation', descES: 'Transformación de liderazgo uno a uno', page: 'LeadershipDevelopmentExecutiveCoaching', color: 'from-emerald-500 to-emerald-600' },
              { titleEN: 'Leadership Training Programs', titleES: 'Programas de Formación de Líderes', descEN: 'Comprehensive workshops for critical competencies', descES: 'Talleres integrales para competencias críticas', page: 'LeadershipDevelopmentTraining', color: 'from-blue-500 to-blue-600' },
              { titleEN: 'Change Management', titleES: 'Manejo del Cambio', descEN: 'Navigate transformation with confidence', descES: 'Navega la transformación con confianza', page: 'LeadershipDevelopmentChangeManagement', color: 'from-blue-500 to-blue-600' },
              { titleEN: 'Professional Development', titleES: 'Desarrollo Profesional', descEN: 'Elevate skills and career growth', descES: 'Eleva habilidades y crecimiento profesional', page: 'LeadershipDevelopmentProfessional', color: 'from-teal-500 to-teal-600' },
              { titleEN: 'Shore University (LMS)', titleES: 'Shore University (LMS)', descEN: 'World-class learning platform', descES: 'Plataforma de aprendizaje de clase mundial', page: 'LeadershipDevelopmentShoreUniversity', color: 'from-indigo-500 to-indigo-600' },
              { titleEN: 'Strategic Onboarding', titleES: 'Onboarding Estratégico', descEN: 'Accelerate new leader success', descES: 'Acelera el éxito de nuevos líderes', page: 'LeadershipDevelopmentStrategicOnboarding', color: 'from-cyan-500 to-cyan-600' }
            ].map((service, index) => (
              <div
                key={index}
                onClick={() => navigate(createPageUrl(service.page))}
                className="group bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-gray-200 hover:border-amber-300 hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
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
      <section id="contact-form" className="py-24 bg-gradient-to-br from-amber-50 to-white">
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
                      className="bg-white border-gray-300 text-gray-900 focus:border-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">Email</label>
                    <Input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-amber-500"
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
                      className="bg-white border-gray-300 text-gray-900 focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Phone' : 'Teléfono'}</label>
                    <Input 
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your succession planning needs' : 'Cuéntanos sobre tus necesidades de planificación de sucesión'}</label>
                  <Textarea 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-white border-gray-300 text-gray-900 min-h-[120px] focus:border-amber-500"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-6 text-lg"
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
              <div className="rounded-2xl overflow-hidden bg-gray-100">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/000954664_image.png"
                  alt="Growth plans and succession"
                  className="w-full h-[300px] object-contain"
                />
              </div>

              <div className="bg-[#0F1B2E] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">{t.preferToTalk}</h3>
                <div className="space-y-4">
                  <a href="tel:+525550898851" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-amber-400" />
                    </div>
                    <span>+52 (55) 5089 8851</span>
                  </a>
                  <a href="mailto:info@shore.com.mx" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-amber-400" />
                    </div>
                    <span>info@shore.com.mx</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}