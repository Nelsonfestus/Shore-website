import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronDown, ChevronRight, Phone, Mail, Star, Quote, Zap, Users, Target, MapPin, Calendar, UserCheck } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-cyan-200/30 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-cyan-300 transition-all duration-300">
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

export default function StrategicOnboarding() {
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
      breadcrumb: ['Home', 'Solutions', 'Leadership Development', 'Strategic Onboarding'],
      heroTitle: 'Strategic Onboarding',
      heroSubtitle: 'Accelerate New Leader Success in Critical First Months',
      heroDescription: 'Structured programs that reduce time-to-productivity and ensure seamless integration of executives into their new roles.',
      getStarted: 'Start Onboarding',
      
      stats: [
        { value: 50, suffix: '%', label: 'Faster Productivity', sub: 'Compared to standard onboarding' },
        { value: 90, suffix: '%', label: 'Success in First Year', sub: 'For onboarded executives' },
        { value: 100, suffix: '', label: 'Day Roadmap', sub: 'Structured integration plan' }
      ],

      componentsTitle: 'Onboarding Program Components',
      components: [
        { icon: MapPin, title: 'Cultural Integration', desc: 'Deep understanding of organizational culture, values, and unwritten rules for seamless fit' },
        { icon: Users, title: 'Stakeholder Mapping', desc: 'Identify and build relationships with key influencers, partners, and critical stakeholders' },
        { icon: Calendar, title: '90-Day Action Plan', desc: 'Structured roadmap with priorities, quick wins, and milestones for the critical first quarter' },
        { icon: UserCheck, title: 'Executive Mentoring', desc: 'Pairing with experienced leaders who provide guidance, insights, and political navigation' },
        { icon: Target, title: 'Team Alignment', desc: 'Sessions to align new leader with direct reports, establish expectations, and build trust' },
        { icon: Zap, title: 'Accelerated Learning', desc: 'Rapid immersion in business strategy, operations, challenges, and opportunities' }
      ],

      processTitle: 'Onboarding Process',
      processSteps: [
        { step: '1', title: 'Pre-Arrival Preparation', desc: 'Gather insights, prepare materials, and set up meetings before the executive\'s start date.' },
        { step: '2', title: 'First 30 Days', desc: 'Focus on listening, learning, building relationships, and understanding the landscape.' },
        { step: '3', title: 'Days 31-60', desc: 'Develop point of view, begin driving initiatives, and establish leadership presence.' },
        { step: '4', title: 'Days 61-90', desc: 'Deliver early wins, solidify relationships, and establish sustainable success patterns.' }
      ],

      focusAreasTitle: 'Critical First 90 Days Focus',
      focusAreas: [
        { title: 'Understand the Business', desc: 'Deep dive into strategy, financials, operations, competitive landscape, and key challenges' },
        { title: 'Build Key Relationships', desc: 'Connect with board members, peers, direct reports, and critical cross-functional partners' },
        { title: 'Assess the Team', desc: 'Evaluate talent, identify gaps, and make necessary organizational changes thoughtfully' },
        { title: 'Establish Quick Wins', desc: 'Identify and deliver early successes that build credibility and momentum' },
        { title: 'Define Vision & Strategy', desc: 'Articulate clear direction and priorities aligned with organizational objectives' },
        { title: 'Navigate Politics', desc: 'Understand power dynamics, build coalitions, and avoid common political pitfalls' }
      ],

      testimonialsTitle: 'Client Success Stories',
      testimonials: [
        {
          quote: 'The strategic onboarding program was invaluable during my transition to CEO. The structured approach and executive mentoring accelerated my effectiveness by months.',
          author: 'Chief Executive Officer',
          company: 'Healthcare Services Company'
        },
        {
          quote: 'Our new executives are productive 50% faster with the onboarding program. The 90-day roadmap ensures nothing is missed and relationships are built early.',
          author: 'CHRO',
          company: 'Global Financial Services'
        }
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'When should onboarding start?', a: 'Ideally, onboarding begins 2-3 weeks before the executive\'s start date with preparation and continues through the first 6-12 months with decreasing intensity.' },
        { q: 'Who should be involved in executive onboarding?', a: 'Key stakeholders include the hiring manager, HR, board members (for C-suite), direct reports, key peers, and an assigned mentor or coach.' },
        { q: 'How is this different from standard onboarding?', a: 'Executive onboarding focuses on strategic integration, political navigation, and accelerating impact rather than just administrative tasks and company policies.' },
        { q: 'What is the role of the executive coach?', a: 'The coach provides confidential guidance, helps navigate challenges, offers an outside perspective, and accelerates the executive\'s effectiveness and integration.' }
      ],

      formTitle: 'Ensure Executive Success',
      formSubtitle: 'Tell us about your executive onboarding needs and we\'ll design a comprehensive program.',
      submitButton: 'Request Onboarding Consultation',
      preferToTalk: 'Prefer to Talk?',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Desarrollo de Liderazgo', 'Onboarding Estratégico'],
      heroTitle: 'Onboarding Estratégico',
      heroSubtitle: 'Acelera el Éxito de Nuevos Líderes en Primeros Meses Críticos',
      heroDescription: 'Programas estructurados que reducen el tiempo de productividad y aseguran la integración perfecta de ejecutivos en sus nuevos roles.',
      getStarted: 'Iniciar Onboarding',
      
      stats: [
        { value: 50, suffix: '%', label: 'Productividad Más Rápida', sub: 'Comparado con onboarding estándar' },
        { value: 90, suffix: '%', label: 'Éxito en Primer Año', sub: 'Para ejecutivos con onboarding' },
        { value: 100, suffix: '', label: 'Hoja de Ruta de Días', sub: 'Plan de integración estructurado' }
      ],

      componentsTitle: 'Componentes del Programa de Onboarding',
      components: [
        { icon: MapPin, title: 'Integración Cultural', desc: 'Comprensión profunda de cultura organizacional, valores y reglas no escritas para ajuste perfecto' },
        { icon: Users, title: 'Mapeo de Stakeholders', desc: 'Identificar y construir relaciones con influenciadores clave, socios y stakeholders críticos' },
        { icon: Calendar, title: 'Plan de Acción de 90 Días', desc: 'Hoja de ruta estructurada con prioridades, victorias rápidas e hitos para el primer trimestre crítico' },
        { icon: UserCheck, title: 'Mentoría Ejecutiva', desc: 'Emparejamiento con líderes experimentados que proporcionan orientación, insights y navegación política' },
        { icon: Target, title: 'Alineación de Equipo', desc: 'Sesiones para alinear nuevo líder con reportes directos, establecer expectativas y construir confianza' },
        { icon: Zap, title: 'Aprendizaje Acelerado', desc: 'Inmersión rápida en estrategia empresarial, operaciones, desafíos y oportunidades' }
      ],

      processTitle: 'Proceso de Onboarding',
      processSteps: [
        { step: '1', title: 'Preparación Pre-Llegada', desc: 'Recopilar insights, preparar materiales y configurar reuniones antes de la fecha de inicio del ejecutivo.' },
        { step: '2', title: 'Primeros 30 Días', desc: 'Enfocarse en escuchar, aprender, construir relaciones y comprender el panorama.' },
        { step: '3', title: 'Días 31-60', desc: 'Desarrollar punto de vista, comenzar a impulsar iniciativas y establecer presencia de liderazgo.' },
        { step: '4', title: 'Días 61-90', desc: 'Entregar victorias tempranas, solidificar relaciones y establecer patrones de éxito sostenibles.' }
      ],

      focusAreasTitle: 'Enfoque Crítico de Primeros 90 Días',
      focusAreas: [
        { title: 'Entender el Negocio', desc: 'Inmersión profunda en estrategia, finanzas, operaciones, panorama competitivo y desafíos clave' },
        { title: 'Construir Relaciones Clave', desc: 'Conectar con miembros de junta, pares, reportes directos y socios críticos interfuncionales' },
        { title: 'Evaluar el Equipo', desc: 'Evaluar talento, identificar brechas y hacer cambios organizacionales necesarios con cuidado' },
        { title: 'Establecer Victorias Rápidas', desc: 'Identificar y entregar éxitos tempranos que construyan credibilidad y momentum' },
        { title: 'Definir Visión y Estrategia', desc: 'Articular dirección clara y prioridades alineadas con objetivos organizacionales' },
        { title: 'Navegar Políticas', desc: 'Entender dinámicas de poder, construir coaliciones y evitar trampas políticas comunes' }
      ],

      testimonialsTitle: 'Historias de Éxito de Clientes',
      testimonials: [
        {
          quote: 'El programa de onboarding estratégico fue invaluable durante mi transición a CEO. El enfoque estructurado y mentoría ejecutiva aceleraron mi efectividad por meses.',
          author: 'Director Ejecutivo',
          company: 'Empresa de Servicios de Salud'
        },
        {
          quote: 'Nuestros nuevos ejecutivos son productivos 50% más rápido con el programa de onboarding. La hoja de ruta de 90 días asegura que nada se pierda y las relaciones se construyan temprano.',
          author: 'CHRO',
          company: 'Servicios Financieros Globales'
        }
      ],

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Cuándo debería comenzar el onboarding?', a: 'Idealmente, el onboarding comienza 2-3 semanas antes de la fecha de inicio del ejecutivo con preparación y continúa a través de los primeros 6-12 meses con intensidad decreciente.' },
        { q: '¿Quién debería estar involucrado en el onboarding ejecutivo?', a: 'Los stakeholders clave incluyen al gerente contratante, RH, miembros de junta (para C-suite), reportes directos, pares clave y un mentor o coach asignado.' },
        { q: '¿En qué se diferencia del onboarding estándar?', a: 'El onboarding ejecutivo se enfoca en integración estratégica, navegación política y acelerar impacto en lugar de solo tareas administrativas y políticas de empresa.' },
        { q: '¿Cuál es el rol del coach ejecutivo?', a: 'El coach proporciona orientación confidencial, ayuda a navegar desafíos, ofrece perspectiva externa y acelera la efectividad e integración del ejecutivo.' }
      ],

      formTitle: 'Asegura el Éxito Ejecutivo',
      formSubtitle: 'Cuéntanos sobre tus necesidades de onboarding ejecutivo y diseñaremos un programa integral.',
      submitButton: 'Solicitar Consulta de Onboarding',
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
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-cyan-500/5"></div>
        <div className="max-w-7xl mx-auto px-6 py-4 relative z-10">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            {t.breadcrumb.map((crumb, index) => (
              <React.Fragment key={index}>
                {index > 0 && <ChevronRight className="w-4 h-4 text-slate-400" />}
                {index < t.breadcrumb.length - 1 ? (
                  <Link 
                    to={createPageUrl(crumb === 'Home' || crumb === 'Inicio' ? 'Home' : crumb === 'Solutions' || crumb === 'Soluciones' ? 'Home' : 'LeadershipDevelopment')} 
                    className="hover:text-cyan-600 transition-all duration-200 hover:underline underline-offset-4 relative group"
                  >
                    {crumb}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-500 group-hover:w-full transition-all duration-300"></span>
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
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/c73b4bbfc_image.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/85 via-cyan-800/80 to-blue-900/85"></div>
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.components.map((component, index) => {
              const Icon = component.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-cyan-50 to-white rounded-2xl p-8 border border-cyan-200 shadow-sm hover:shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-300 transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/30">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{component.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{component.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 bg-gradient-to-br from-cyan-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t.focusAreasTitle}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.focusAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-cyan-200 hover:shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-300 hover:scale-[1.02] transition-all duration-300">
                <h3 className="font-bold text-gray-900 text-base mb-2">{area.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{area.desc}</p>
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
                <div className="w-16 h-16 rounded-full bg-cyan-500 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/30">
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
              { titleEN: 'Change Management', titleES: 'Manejo del Cambio', descEN: 'Navigate transformation with confidence', descES: 'Navega la transformación con confianza', page: 'LeadershipDevelopmentChangeManagement', color: 'from-blue-500 to-blue-600' },
              { titleEN: 'Professional Development', titleES: 'Desarrollo Profesional', descEN: 'Elevate skills and career growth', descES: 'Eleva habilidades y crecimiento profesional', page: 'LeadershipDevelopmentProfessional', color: 'from-teal-500 to-teal-600' },
              { titleEN: 'Growth Plans & Succession', titleES: 'Planes de Crecimiento y Sucesión', descEN: 'Build leadership pipelines and retain talent', descES: 'Construye pipelines de liderazgo y retén talento', page: 'LeadershipDevelopmentGrowthPlans', color: 'from-amber-500 to-amber-600' },
              { titleEN: 'Shore University (LMS)', titleES: 'Shore University (LMS)', descEN: 'World-class learning platform', descES: 'Plataforma de aprendizaje de clase mundial', page: 'LeadershipDevelopmentShoreUniversity', color: 'from-indigo-500 to-indigo-600' }
            ].map((service, index) => (
              <div
                key={index}
                onClick={() => navigate(createPageUrl(service.page))}
                className="group bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-gray-200 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-cyan-600 transition-colors">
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
      <section className="py-24 bg-gradient-to-br from-cyan-50 to-white">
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
      <section id="contact-form" className="py-24 bg-gradient-to-br from-cyan-50 to-white">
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
                      className="bg-white border-gray-300 text-gray-900 focus:border-cyan-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">Email</label>
                    <Input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-cyan-500"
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
                      className="bg-white border-gray-300 text-gray-900 focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Phone' : 'Teléfono'}</label>
                    <Input 
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your onboarding needs' : 'Cuéntanos sobre tus necesidades de onboarding'}</label>
                  <Textarea 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-white border-gray-300 text-gray-900 min-h-[120px] focus:border-cyan-500"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-6 text-lg"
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
                  alt="Strategic onboarding"
                  className="w-full h-[300px] object-contain"
                />
              </div>

              <div className="bg-[#0F1B2E] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">{t.preferToTalk}</h3>
                <div className="space-y-4">
                  <a href="tel:+525550898851" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-cyan-400" />
                    </div>
                    <span>+52 (55) 5089 8851</span>
                  </a>
                  <a href="mailto:info@shore.com.mx" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-cyan-400" />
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