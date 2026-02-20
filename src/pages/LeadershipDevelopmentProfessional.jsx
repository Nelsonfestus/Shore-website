import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronDown, ChevronRight, Phone, Mail, Star, Quote, TrendingUp, Users, Target, Lightbulb, Award, Briefcase } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-teal-200/30 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-teal-300 transition-all duration-300">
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

export default function ProfessionalDevelopment() {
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
      breadcrumb: ['Home', 'Solutions', 'Leadership Development', 'Professional Development'],
      heroTitle: 'Professional Development',
      heroSubtitle: 'Elevate Teams Through Personalized Growth',
      heroDescription: 'Customized training and mentoring programs that increase engagement, build capabilities, and create high-performing teams at all levels.',
      getStarted: 'Explore Programs',
      
      stats: [
        { value: 40, suffix: '%', label: 'Employee Satisfaction', sub: 'Increase with development programs' },
        { value: 87, suffix: '%', label: 'Skill Improvement', sub: 'Measurable competency growth' },
        { value: 75, suffix: '%', label: 'Engagement Boost', sub: 'Higher team motivation' }
      ],

      focusAreasTitle: 'Development Focus Areas',
      focusAreas: [
        { icon: Target, title: 'Career Development Planning', desc: 'Create personalized career roadmaps aligned with organizational needs and individual aspirations' },
        { icon: Users, title: 'Team Coaching', desc: 'Enhance team dynamics, collaboration, and collective performance through structured coaching' },
        { icon: TrendingUp, title: 'Skills Assessments', desc: 'Identify capability gaps and development opportunities using proven assessment tools' },
        { icon: Lightbulb, title: 'Mentoring Programs', desc: 'Connect high-potential employees with experienced mentors for knowledge transfer and growth' }
      ],

      engagementTitle: 'Flexible Engagement Models',
      engagementModels: [
        { title: 'Individual Development Plans', desc: 'One-on-one coaching and personalized learning journeys tailored to individual strengths and growth areas' },
        { title: 'Cohort-Based Programs', desc: 'Group learning experiences that build peer networks and create shared development momentum' },
        { title: 'Team Workshops', desc: 'Interactive sessions focused on collective capability building and team performance improvement' },
        { title: 'Blended Learning', desc: 'Combination of workshops, e-learning, coaching, and on-the-job application for maximum impact' },
        { title: 'Micro-Learning Modules', desc: 'Bite-sized, focused training that fits into busy schedules and enables continuous learning' },
        { title: 'Action Learning Projects', desc: 'Real business challenges as development vehicles that deliver both learning and business value' }
      ],

      processTitle: 'Our Development Approach',
      processSteps: [
        { step: '1', title: 'Needs Analysis', desc: 'Assess individual and team capability gaps through assessments, interviews, and performance data.' },
        { step: '2', title: 'Program Design', desc: 'Create customized development plans with clear objectives, timelines, and success metrics.' },
        { step: '3', title: 'Implementation', desc: 'Deliver engaging programs through mix of coaching, training, mentoring, and experiential learning.' },
        { step: '4', title: 'Measurement & Support', desc: 'Track progress, provide ongoing support, and adjust programs based on feedback and results.' }
      ],

      testimonialsTitle: 'Client Success Stories',
      testimonials: [
        {
          quote: 'The professional development program transformed our mid-level managers. We saw significant improvements in engagement, capabilities, and retention.',
          author: 'VP of Talent Development',
          company: 'Technology Services Company'
        },
        {
          quote: 'The personalized approach made all the difference. Our team members felt valued and invested in, which translated to better performance and morale.',
          author: 'HR Director',
          company: 'Healthcare Organization'
        }
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'Who is professional development for?', a: 'Our programs serve professionals at all levels - from individual contributors to senior managers. We customize content and delivery based on the audience and organizational needs.' },
        { q: 'How is this different from leadership development?', a: 'While leadership development focuses on formal leadership competencies, professional development addresses broader career growth, technical skills, and personal effectiveness for all employees.' },
        { q: 'Can programs be delivered remotely?', a: 'Yes, we offer fully virtual, in-person, and hybrid delivery options. Our virtual programs are highly interactive and engaging, not just webinars.' },
        { q: 'How do you measure program impact?', a: 'We use pre/post assessments, skill demonstrations, 360-degree feedback, engagement surveys, and business performance metrics to measure development and ROI.' }
      ],

      formTitle: 'Invest in Your Team\'s Growth',
      formSubtitle: 'Tell us about your development needs and we\'ll create a customized solution.',
      submitButton: 'Request Development Consultation',
      preferToTalk: 'Prefer to Talk?',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Desarrollo de Liderazgo', 'Desarrollo Profesional'],
      heroTitle: 'Desarrollo Profesional',
      heroSubtitle: 'Eleva Equipos a Través del Crecimiento Personalizado',
      heroDescription: 'Programas personalizados de capacitación y mentoría que aumentan el compromiso, desarrollan capacidades y crean equipos de alto rendimiento en todos los niveles.',
      getStarted: 'Explorar Programas',
      
      stats: [
        { value: 40, suffix: '%', label: 'Satisfacción de Empleados', sub: 'Aumento con programas de desarrollo' },
        { value: 87, suffix: '%', label: 'Mejora de Habilidades', sub: 'Crecimiento medible de competencias' },
        { value: 75, suffix: '%', label: 'Impulso de Compromiso', sub: 'Mayor motivación del equipo' }
      ],

      focusAreasTitle: 'Áreas de Enfoque de Desarrollo',
      focusAreas: [
        { icon: Target, title: 'Planificación de Desarrollo de Carrera', desc: 'Crear hojas de ruta profesionales personalizadas alineadas con necesidades organizacionales y aspiraciones individuales' },
        { icon: Users, title: 'Coaching de Equipo', desc: 'Mejorar dinámicas de equipo, colaboración y desempeño colectivo a través de coaching estructurado' },
        { icon: TrendingUp, title: 'Evaluaciones de Habilidades', desc: 'Identificar brechas de capacidad y oportunidades de desarrollo usando herramientas de evaluación probadas' },
        { icon: Lightbulb, title: 'Programas de Mentoría', desc: 'Conectar empleados de alto potencial con mentores experimentados para transferencia de conocimiento y crecimiento' }
      ],

      engagementTitle: 'Modelos Flexibles de Compromiso',
      engagementModels: [
        { title: 'Planes de Desarrollo Individual', desc: 'Coaching uno a uno y viajes de aprendizaje personalizados adaptados a fortalezas individuales y áreas de crecimiento' },
        { title: 'Programas Basados en Cohortes', desc: 'Experiencias de aprendizaje grupal que construyen redes entre pares y crean impulso de desarrollo compartido' },
        { title: 'Talleres de Equipo', desc: 'Sesiones interactivas enfocadas en construcción de capacidad colectiva y mejora del desempeño del equipo' },
        { title: 'Aprendizaje Mixto', desc: 'Combinación de talleres, e-learning, coaching y aplicación en el trabajo para máximo impacto' },
        { title: 'Módulos de Micro-Aprendizaje', desc: 'Capacitación enfocada y de tamaño reducido que se ajusta a horarios ocupados y permite aprendizaje continuo' },
        { title: 'Proyectos de Aprendizaje en Acción', desc: 'Desafíos empresariales reales como vehículos de desarrollo que entregan tanto aprendizaje como valor empresarial' }
      ],

      processTitle: 'Nuestro Enfoque de Desarrollo',
      processSteps: [
        { step: '1', title: 'Análisis de Necesidades', desc: 'Evaluar brechas de capacidad individual y de equipo a través de evaluaciones, entrevistas y datos de desempeño.' },
        { step: '2', title: 'Diseño de Programa', desc: 'Crear planes de desarrollo personalizados con objetivos claros, cronogramas y métricas de éxito.' },
        { step: '3', title: 'Implementación', desc: 'Entregar programas atractivos a través de mezcla de coaching, capacitación, mentoría y aprendizaje experiencial.' },
        { step: '4', title: 'Medición y Soporte', desc: 'Rastrear progreso, proporcionar apoyo continuo y ajustar programas basados en retroalimentación y resultados.' }
      ],

      testimonialsTitle: 'Historias de Éxito de Clientes',
      testimonials: [
        {
          quote: 'El programa de desarrollo profesional transformó a nuestros gerentes de nivel medio. Vimos mejoras significativas en compromiso, capacidades y retención.',
          author: 'VP de Desarrollo de Talento',
          company: 'Empresa de Servicios de Tecnología'
        },
        {
          quote: 'El enfoque personalizado hizo toda la diferencia. Los miembros de nuestro equipo se sintieron valorados e invertidos, lo que se tradujo en mejor desempeño y moral.',
          author: 'Director de RH',
          company: 'Organización de Salud'
        }
      ],

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Para quién es el desarrollo profesional?', a: 'Nuestros programas sirven a profesionales en todos los niveles - desde contribuidores individuales hasta gerentes senior. Personalizamos contenido y entrega basados en la audiencia y necesidades organizacionales.' },
        { q: '¿En qué se diferencia del desarrollo de liderazgo?', a: 'Mientras el desarrollo de liderazgo se enfoca en competencias de liderazgo formal, el desarrollo profesional aborda crecimiento profesional más amplio, habilidades técnicas y efectividad personal para todos los empleados.' },
        { q: '¿Se pueden entregar los programas remotamente?', a: 'Sí, ofrecemos opciones de entrega totalmente virtual, presencial e híbrida. Nuestros programas virtuales son altamente interactivos y atractivos, no solo webinars.' },
        { q: '¿Cómo miden el impacto del programa?', a: 'Utilizamos evaluaciones pre/post, demostraciones de habilidades, retroalimentación 360 grados, encuestas de compromiso y métricas de desempeño empresarial para medir desarrollo y ROI.' }
      ],

      formTitle: 'Invierte en el Crecimiento de Tu Equipo',
      formSubtitle: 'Cuéntanos sobre tus necesidades de desarrollo y crearemos una solución personalizada.',
      submitButton: 'Solicitar Consulta de Desarrollo',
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
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-transparent to-teal-500/5"></div>
        <div className="max-w-7xl mx-auto px-6 py-4 relative z-10">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            {t.breadcrumb.map((crumb, index) => (
              <React.Fragment key={index}>
                {index > 0 && <ChevronRight className="w-4 h-4 text-slate-400" />}
                {index < t.breadcrumb.length - 1 ? (
                  <Link 
                    to={createPageUrl(crumb === 'Home' || crumb === 'Inicio' ? 'Home' : crumb === 'Solutions' || crumb === 'Soluciones' ? 'Home' : 'LeadershipDevelopment')} 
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
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/b00ab4a0b_image.png')", backgroundPosition: 'center 20%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900/85 via-teal-800/80 to-cyan-900/85"></div>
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

      {/* Focus Areas */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            {t.focusAreasTitle}
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {t.focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 border border-teal-200 shadow-sm hover:shadow-lg hover:shadow-teal-500/10 hover:border-teal-300 transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center mb-4 shadow-lg shadow-teal-500/30">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{area.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{area.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-24 bg-gradient-to-br from-teal-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t.engagementTitle}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.engagementModels.map((model, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-teal-200 hover:shadow-lg hover:shadow-teal-500/10 hover:border-teal-300 hover:scale-[1.02] transition-all duration-300">
                <h3 className="font-bold text-gray-900 text-base mb-2">{model.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{model.desc}</p>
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
                <div className="w-16 h-16 rounded-full bg-teal-500 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-teal-500/30">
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
              { titleEN: 'Growth Plans & Succession', titleES: 'Planes de Crecimiento y Sucesión', descEN: 'Build leadership pipelines and retain talent', descES: 'Construye pipelines de liderazgo y retén talento', page: 'LeadershipDevelopmentGrowthPlans', color: 'from-amber-500 to-amber-600' },
              { titleEN: 'Shore University (LMS)', titleES: 'Shore University (LMS)', descEN: 'World-class learning platform', descES: 'Plataforma de aprendizaje de clase mundial', page: 'LeadershipDevelopmentShoreUniversity', color: 'from-indigo-500 to-indigo-600' },
              { titleEN: 'Strategic Onboarding', titleES: 'Onboarding Estratégico', descEN: 'Accelerate new leader success', descES: 'Acelera el éxito de nuevos líderes', page: 'LeadershipDevelopmentStrategicOnboarding', color: 'from-cyan-500 to-cyan-600' }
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
      <section id="contact-form" className="py-24 bg-gradient-to-br from-teal-50 to-white">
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
                  <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your development needs' : 'Cuéntanos sobre tus necesidades de desarrollo'}</label>
                  <Textarea 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-white border-gray-300 text-gray-900 min-h-[120px] focus:border-teal-500"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-6 text-lg"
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
                  alt="Professional development"
                  className="w-full h-[300px] object-contain"
                />
              </div>

              <div className="bg-[#0F1B2E] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">{t.preferToTalk}</h3>
                <div className="space-y-4">
                  <a href="tel:+525550898851" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-teal-400" />
                    </div>
                    <span>+52 (55) 5089 8851</span>
                  </a>
                  <a href="mailto:info@shore.com.mx" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-teal-400" />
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