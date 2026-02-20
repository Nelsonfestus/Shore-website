import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronDown, ChevronRight, Phone, Mail, Star, Quote, RefreshCw, Users, MessageCircle, TrendingUp, Shield, Zap } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-blue-200/30 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300">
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

export default function ChangeManagement() {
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
      breadcrumb: ['Home', 'Solutions', 'Leadership Development', 'Change Management'],
      heroTitle: 'Change Management',
      heroSubtitle: 'Navigate Transformation with Confidence',
      heroDescription: 'Strategic frameworks and expert guidance to reduce resistance, accelerate adoption, and ensure successful organizational change.',
      getStarted: 'Start Your Transformation',
      
      stats: [
        { value: 60, suffix: '%', label: 'Resistance Reduction', sub: 'Compared to standard change initiatives' },
        { value: 85, suffix: '%', label: 'Adoption Rate', sub: 'For managed transformations' },
        { value: 40, suffix: '%', label: 'Faster Implementation', sub: 'With structured approach' }
      ],

      pillarsTitle: 'Four Pillars of Change Management',
      pillars: [
        { icon: MessageCircle, title: 'Communication', desc: 'Clear, consistent messaging tailored to stakeholder needs throughout the transformation journey' },
        { icon: RefreshCw, title: 'Processes', desc: 'Redesigned workflows and operating models aligned with the new organizational state' },
        { icon: Users, title: 'Training', desc: 'Targeted skill development to ensure teams can execute in the transformed environment' },
        { icon: Shield, title: 'Sensitization', desc: 'Building awareness, understanding, and emotional readiness for change across the organization' }
      ],

      processTitle: 'Our Change Management Process',
      processSteps: [
        { step: '1', title: 'Organizational Diagnosis', desc: 'Assess change readiness, identify stakeholders, and understand cultural dynamics and potential barriers.' },
        { step: '2', title: 'Change Strategy Design', desc: 'Develop comprehensive change management plan with clear communication, training, and engagement strategies.' },
        { step: '3', title: 'Leadership Development', desc: 'Prepare change agents and leaders with skills and tools to champion and sustain transformation.' },
        { step: '4', title: 'Implementation & Support', desc: 'Execute change plan with ongoing monitoring, feedback mechanisms, and adaptive adjustments.' }
      ],

      approachTitle: 'Our Comprehensive Approach',
      approaches: [
        { title: 'Change Readiness Assessment', desc: 'Measure organizational appetite and capacity for change through focus groups, surveys, and stakeholder interviews' },
        { title: 'Stakeholder Engagement', desc: 'Identify and engage key influencers, champions, and resistors with tailored communication strategies' },
        { title: 'Communication Strategy', desc: 'Design and execute multi-channel communication plan with key messages, timing, and feedback loops' },
        { title: 'Training & Development', desc: 'Build capabilities required for new ways of working through workshops, e-learning, and coaching' },
        { title: 'Change Champion Network', desc: 'Develop and support internal change agents to cascade messages and provide peer-to-peer support' },
        { title: 'Measurement & Adjustment', desc: 'Track adoption metrics, gather feedback, and make real-time adjustments to optimize outcomes' }
      ],

      testimonialsTitle: 'Client Success Stories',
      testimonials: [
        {
          quote: 'The change management approach helped us navigate our digital transformation with 60% less resistance than our previous initiatives. The framework was invaluable.',
          author: 'Chief Transformation Officer',
          company: 'Global Retail Corporation'
        },
        {
          quote: 'Our merger integration was seamless thanks to the structured change management methodology. Employees were engaged and productive throughout.',
          author: 'VP of Integration',
          company: 'Fortune 500 Financial Services'
        }
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'What types of organizational changes can you support?', a: 'We support all types of transformations including digital transformation, mergers & acquisitions, restructuring, cultural change, new technology implementations, and operating model redesigns.' },
        { q: 'How long does a change management engagement typically last?', a: 'Engagements range from 3 months for focused initiatives to 18+ months for large-scale transformations. Duration depends on scope, complexity, and organizational size.' },
        { q: 'How do you measure change management success?', a: 'We use multiple metrics including adoption rates, speed to proficiency, employee engagement scores, resistance indicators, and business impact measures tied to transformation goals.' },
        { q: 'Do you provide change management tools and methodologies?', a: 'Yes, we provide proven frameworks like our ChangeMaps™ assessment, communication templates, training materials, and measurement dashboards customized to your needs.' }
      ],

      formTitle: 'Plan Your Transformation',
      formSubtitle: 'Tell us about your change initiative and we\'ll design a change management strategy.',
      submitButton: 'Request Change Strategy Consultation',
      preferToTalk: 'Prefer to Talk?',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Desarrollo de Liderazgo', 'Manejo del Cambio'],
      heroTitle: 'Manejo del Cambio',
      heroSubtitle: 'Navega la Transformación con Confianza',
      heroDescription: 'Marcos estratégicos y orientación experta para reducir la resistencia, acelerar la adopción y asegurar el cambio organizacional exitoso.',
      getStarted: 'Inicia Tu Transformación',
      
      stats: [
        { value: 60, suffix: '%', label: 'Reducción de Resistencia', sub: 'Comparado con iniciativas de cambio estándar' },
        { value: 85, suffix: '%', label: 'Tasa de Adopción', sub: 'Para transformaciones gestionadas' },
        { value: 40, suffix: '%', label: 'Implementación Más Rápida', sub: 'Con enfoque estructurado' }
      ],

      pillarsTitle: 'Cuatro Pilares del Manejo del Cambio',
      pillars: [
        { icon: MessageCircle, title: 'Comunicación', desc: 'Mensajes claros y consistentes adaptados a las necesidades de stakeholders durante el viaje de transformación' },
        { icon: RefreshCw, title: 'Procesos', desc: 'Flujos de trabajo y modelos operativos rediseñados alineados con el nuevo estado organizacional' },
        { icon: Users, title: 'Entrenamiento', desc: 'Desarrollo de habilidades dirigido para asegurar que los equipos puedan ejecutar en el entorno transformado' },
        { icon: Shield, title: 'Sensibilización', desc: 'Construcción de conciencia, comprensión y preparación emocional para el cambio en toda la organización' }
      ],

      processTitle: 'Nuestro Proceso de Manejo del Cambio',
      processSteps: [
        { step: '1', title: 'Diagnóstico Organizacional', desc: 'Evaluar disponibilidad al cambio, identificar stakeholders y comprender dinámicas culturales y barreras potenciales.' },
        { step: '2', title: 'Diseño de Estrategia de Cambio', desc: 'Desarrollar plan integral de manejo de cambio con estrategias claras de comunicación, capacitación y compromiso.' },
        { step: '3', title: 'Desarrollo de Liderazgo', desc: 'Preparar agentes de cambio y líderes con habilidades y herramientas para impulsar y sostener la transformación.' },
        { step: '4', title: 'Implementación y Soporte', desc: 'Ejecutar plan de cambio con monitoreo continuo, mecanismos de retroalimentación y ajustes adaptativos.' }
      ],

      approachTitle: 'Nuestro Enfoque Integral',
      approaches: [
        { title: 'Evaluación de Disponibilidad al Cambio', desc: 'Medir apetito y capacidad organizacional para el cambio a través de grupos focales, encuestas y entrevistas con stakeholders' },
        { title: 'Compromiso de Stakeholders', desc: 'Identificar y comprometer influenciadores clave, campeones y resistentes con estrategias de comunicación personalizadas' },
        { title: 'Estrategia de Comunicación', desc: 'Diseñar y ejecutar plan de comunicación multicanal con mensajes clave, timing y loops de retroalimentación' },
        { title: 'Capacitación y Desarrollo', desc: 'Construir capacidades requeridas para nuevas formas de trabajo a través de talleres, e-learning y coaching' },
        { title: 'Red de Campeones del Cambio', desc: 'Desarrollar y apoyar agentes internos de cambio para cascadear mensajes y proporcionar apoyo entre pares' },
        { title: 'Medición y Ajuste', desc: 'Rastrear métricas de adopción, recopilar retroalimentación y hacer ajustes en tiempo real para optimizar resultados' }
      ],

      testimonialsTitle: 'Historias de Éxito de Clientes',
      testimonials: [
        {
          quote: 'El enfoque de manejo del cambio nos ayudó a navegar nuestra transformación digital con 60% menos resistencia que nuestras iniciativas previas. El marco fue invaluable.',
          author: 'Director de Transformación',
          company: 'Corporación Minorista Global'
        },
        {
          quote: 'Nuestra integración de fusión fue perfecta gracias a la metodología estructurada de manejo del cambio. Los empleados estuvieron comprometidos y productivos durante todo el proceso.',
          author: 'VP de Integración',
          company: 'Servicios Financieros Fortune 500'
        }
      ],

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Qué tipos de cambios organizacionales pueden apoyar?', a: 'Apoyamos todo tipo de transformaciones incluyendo transformación digital, fusiones y adquisiciones, reestructuración, cambio cultural, implementaciones de nuevas tecnologías y rediseños de modelos operativos.' },
        { q: '¿Cuánto dura típicamente un compromiso de manejo del cambio?', a: 'Los compromisos van desde 3 meses para iniciativas enfocadas hasta 18+ meses para transformaciones a gran escala. La duración depende del alcance, complejidad y tamaño organizacional.' },
        { q: '¿Cómo miden el éxito del manejo del cambio?', a: 'Utilizamos múltiples métricas incluyendo tasas de adopción, velocidad de competencia, puntajes de compromiso de empleados, indicadores de resistencia y medidas de impacto empresarial vinculadas a objetivos de transformación.' },
        { q: '¿Proporcionan herramientas y metodologías de manejo del cambio?', a: 'Sí, proporcionamos marcos probados como nuestra evaluación ChangeMaps™, plantillas de comunicación, materiales de capacitación y paneles de medición personalizados a tus necesidades.' }
      ],

      formTitle: 'Planifica Tu Transformación',
      formSubtitle: 'Cuéntanos sobre tu iniciativa de cambio y diseñaremos una estrategia de manejo del cambio.',
      submitButton: 'Solicitar Consulta de Estrategia de Cambio',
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
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-blue-500/5"></div>
        <div className="max-w-7xl mx-auto px-6 py-4 relative z-10">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            {t.breadcrumb.map((crumb, index) => (
              <React.Fragment key={index}>
                {index > 0 && <ChevronRight className="w-4 h-4 text-slate-400" />}
                {index < t.breadcrumb.length - 1 ? (
                  <Link 
                    to={createPageUrl(crumb === 'Home' || crumb === 'Inicio' ? 'Home' : crumb === 'Solutions' || crumb === 'Soluciones' ? 'Home' : 'LeadershipDevelopment')} 
                    className="hover:text-purple-600 transition-all duration-200 hover:underline underline-offset-4 relative group"
                  >
                    {crumb}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-500 group-hover:w-full transition-all duration-300"></span>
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
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/4e9e30005_image.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/85 via-blue-800/80 to-indigo-900/85"></div>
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

      {/* Four Pillars */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            {t.pillarsTitle}
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {t.pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-200 shadow-sm hover:shadow-lg hover:shadow-blue-500/10 hover:border-blue-300 transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{pillar.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t.approachTitle}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.approaches.map((approach, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-blue-200 hover:shadow-lg hover:shadow-blue-500/10 hover:border-blue-300 hover:scale-[1.02] transition-all duration-300">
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
                <div className="w-16 h-16 rounded-full bg-blue-500 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/30">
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
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { titleEN: 'Executive Coaching', titleES: 'Coaching Ejecutivo', descEN: 'One-on-one leadership transformation', descES: 'Transformación de liderazgo uno a uno', page: 'LeadershipDevelopmentExecutiveCoaching', color: 'from-emerald-500 to-emerald-600' },
              { titleEN: 'Leadership Training Programs', titleES: 'Programas de Formación de Líderes', descEN: 'Comprehensive workshops for critical competencies', descES: 'Talleres integrales para competencias críticas', page: 'LeadershipDevelopmentTraining', color: 'from-blue-500 to-blue-600' },
              { titleEN: 'Professional Development', titleES: 'Desarrollo Profesional', descEN: 'Elevate skills and career growth', descES: 'Eleva habilidades y crecimiento profesional', page: 'LeadershipDevelopmentProfessional', color: 'from-teal-500 to-teal-600' },
              { titleEN: 'Growth Plans & Succession', titleES: 'Planes de Crecimiento y Sucesión', descEN: 'Build leadership pipelines and retain talent', descES: 'Construye pipelines de liderazgo y retén talento', page: 'LeadershipDevelopmentGrowthPlans', color: 'from-amber-500 to-amber-600' },
              { titleEN: 'Shore University (LMS)', titleES: 'Shore University (LMS)', descEN: 'World-class learning platform', descES: 'Plataforma de aprendizaje de clase mundial', page: 'LeadershipDevelopmentShoreUniversity', color: 'from-indigo-500 to-indigo-600' },
              { titleEN: 'Strategic Onboarding', titleES: 'Onboarding Estratégico', descEN: 'Accelerate new leader success', descES: 'Acelera el éxito de nuevos líderes', page: 'LeadershipDevelopmentStrategicOnboarding', color: 'from-cyan-500 to-cyan-600' }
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
      <section id="contact-form" className="py-24 bg-gradient-to-br from-blue-50 to-white">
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
                  <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your change initiative' : 'Cuéntanos sobre tu iniciativa de cambio'}</label>
                  <Textarea 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-white border-gray-300 text-gray-900 min-h-[120px] focus:border-blue-500"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-6 text-lg"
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
                  alt="Change management"
                  className="w-full h-[300px] object-contain"
                />
              </div>

              <div className="bg-[#0F1B2E] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">{t.preferToTalk}</h3>
                <div className="space-y-4">
                  <a href="tel:+525550898851" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-blue-400" />
                    </div>
                    <span>+52 (55) 5089 8851</span>
                  </a>
                  <a href="mailto:info@shore.com.mx" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-blue-400" />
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