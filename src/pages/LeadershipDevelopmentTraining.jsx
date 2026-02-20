import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronDown, ChevronRight, Phone, Mail, Star, Quote, Users, MessageSquare, Target, Lightbulb, BookOpen, Award } from 'lucide-react';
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

export default function LeadershipTraining() {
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
      breadcrumb: ['Home', 'Solutions', 'Leadership Development', 'Leadership Training Programs'],
      heroTitle: 'Leadership Training Programs',
      heroSubtitle: 'Build Exceptional Leaders at Every Level',
      heroDescription: 'Comprehensive workshops and seminars designed to develop critical leadership competencies and drive organizational excellence.',
      getStarted: 'Explore Programs',
      
      stats: [
        { value: 45, suffix: '%', label: 'Manager Effectiveness', sub: 'Increase after training' },
        { value: 94, suffix: '%', label: 'Custom Designed', sub: 'Tailored to company culture' },
        { value: 16, suffix: '+', label: 'Core Topics', sub: 'From communication to strategy' }
      ],

      topicsTitle: 'Leadership Development Topics',
      topics: [
        { title: 'Change Management', desc: 'Navigate organizational transformation with confidence' },
        { title: 'Accountability', desc: 'Foster ownership and responsibility across teams' },
        { title: 'Conflict Resolution', desc: 'Transform disputes into opportunities for growth' },
        { title: 'Communication', desc: 'Master effective communication and active listening' },
        { title: 'Emotional Intelligence', desc: 'Develop self-awareness and empathy in leadership' },
        { title: 'Team Work', desc: 'Build high-performing collaborative teams' },
        { title: 'Performance Management', desc: 'Drive results through effective goal-setting and feedback' },
        { title: 'Career Development', desc: 'Create pathways for growth and succession' },
        { title: 'Strategic Thinking', desc: 'Enhance long-term vision and planning capabilities' },
        { title: 'Coaching Practices', desc: 'Develop coaching mindset and skills' },
        { title: 'Empathy & Feedback', desc: 'Give constructive feedback with emotional intelligence' },
        { title: 'Effective Presentations', desc: 'Command attention and inspire action' },
        { title: 'Decision Making', desc: 'Make confident decisions under pressure' },
        { title: 'Personal Branding', desc: 'Build authentic leadership presence' },
        { title: 'Diversity & Inclusion', desc: 'Lead inclusive teams and foster belonging' },
        { title: 'Generational Leadership', desc: 'Bridge generational gaps and leverage diversity' }
      ],

      processTitle: 'Our Training Approach',
      processSteps: [
        { step: '1', title: 'Needs Assessment', desc: 'Identify skill gaps and organizational objectives through stakeholder interviews and assessments.' },
        { step: '2', title: 'Custom Design', desc: 'Create tailored programs aligned with your culture, challenges, and business goals.' },
        { step: '3', title: 'Experiential Learning', desc: 'Deliver engaging workshops with practical exercises, case studies, and real-world application.' },
        { step: '4', title: 'Sustained Impact', desc: 'Provide follow-up support, reinforcement activities, and measurement of learning transfer.' }
      ],

      deliveryTitle: 'Flexible Delivery Options',
      deliveryOptions: [
        { icon: Users, title: 'In-Person Workshops', desc: 'Intensive face-to-face sessions for deep engagement and team building' },
        { icon: MessageSquare, title: 'Virtual Training', desc: 'Interactive online programs accessible from anywhere' },
        { icon: Target, title: 'Blended Learning', desc: 'Combination of virtual and in-person for maximum flexibility' },
        { icon: Lightbulb, title: 'Train-the-Trainer', desc: 'Certify internal facilitators to scale impact' }
      ],

      testimonialsTitle: 'Client Success Stories',
      testimonials: [
        {
          quote: 'The leadership training transformed our management team. We saw immediate improvements in communication, accountability, and team performance.',
          author: 'VP of Human Resources',
          company: 'Global Manufacturing Company'
        },
        {
          quote: 'Highly practical and engaging. Our leaders left with tools they could apply immediately. Best training investment we\'ve made.',
          author: 'Chief Learning Officer',
          company: 'Technology Firm'
        }
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'Can programs be customized to our industry?', a: 'Absolutely. We design all programs around your specific industry challenges, using relevant case studies and scenarios from your business context.' },
        { q: 'What is the typical duration of training programs?', a: 'Programs range from half-day workshops to multi-week academies. Most popular formats are 2-day intensives or 6-session cohort-based programs.' },
        { q: 'Do you offer virtual training?', a: 'Yes, we offer fully virtual, in-person, and hybrid delivery options to meet your organizational needs and participant locations.' },
        { q: 'How do you measure training effectiveness?', a: 'We use pre/post assessments, behavioral observations, participant feedback, and business impact metrics to measure learning and application.' }
      ],

      formTitle: 'Design Your Leadership Program',
      formSubtitle: 'Tell us about your training needs and we\'ll create a custom solution.',
      submitButton: 'Request Program Consultation',
      preferToTalk: 'Prefer to Talk?',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Desarrollo de Liderazgo', 'Programas de Formación de Líderes'],
      heroTitle: 'Programas de Formación de Líderes',
      heroSubtitle: 'Construye Líderes Excepcionales en Todos los Niveles',
      heroDescription: 'Talleres y seminarios integrales diseñados para desarrollar competencias críticas de liderazgo e impulsar la excelencia organizacional.',
      getStarted: 'Explorar Programas',
      
      stats: [
        { value: 45, suffix: '%', label: 'Efectividad de Gerentes', sub: 'Aumento después de la formación' },
        { value: 94, suffix: '%', label: 'Diseño Personalizado', sub: 'Adaptado a la cultura empresarial' },
        { value: 16, suffix: '+', label: 'Temas Principales', sub: 'De comunicación a estrategia' }
      ],

      topicsTitle: 'Temas de Desarrollo de Liderazgo',
      topics: [
        { title: 'Manejo del Cambio', desc: 'Navega la transformación organizacional con confianza' },
        { title: 'Responsabilidad', desc: 'Fomenta propiedad y responsabilidad en los equipos' },
        { title: 'Resolución de Conflictos', desc: 'Transforma disputas en oportunidades de crecimiento' },
        { title: 'Comunicación', desc: 'Domina la comunicación efectiva y escucha activa' },
        { title: 'Inteligencia Emocional', desc: 'Desarrolla autoconciencia y empatía en el liderazgo' },
        { title: 'Trabajo en Equipo', desc: 'Construye equipos colaborativos de alto rendimiento' },
        { title: 'Manejo del Desempeño', desc: 'Impulsa resultados a través de objetivos efectivos y retroalimentación' },
        { title: 'Desarrollo de Carrera', desc: 'Crea caminos para crecimiento y sucesión' },
        { title: 'Pensamiento Estratégico', desc: 'Mejora la visión y capacidades de planificación a largo plazo' },
        { title: 'Prácticas de Coaching', desc: 'Desarrolla mentalidad y habilidades de coaching' },
        { title: 'Empatía y Retroalimentación', desc: 'Da retroalimentación constructiva con inteligencia emocional' },
        { title: 'Presentaciones Efectivas', desc: 'Capta atención e inspira a la acción' },
        { title: 'Toma de Decisiones', desc: 'Toma decisiones confiadas bajo presión' },
        { title: 'Marca Personal', desc: 'Construye presencia de liderazgo auténtica' },
        { title: 'Diversidad e Inclusión', desc: 'Lidera equipos inclusivos y fomenta pertenencia' },
        { title: 'Liderazgo Generacional', desc: 'Cierra brechas generacionales y aprovecha diversidad' }
      ],

      processTitle: 'Nuestro Enfoque de Formación',
      processSteps: [
        { step: '1', title: 'Evaluación de Necesidades', desc: 'Identifica brechas de habilidades y objetivos organizacionales a través de entrevistas con stakeholders y evaluaciones.' },
        { step: '2', title: 'Diseño Personalizado', desc: 'Crea programas personalizados alineados con tu cultura, desafíos y objetivos empresariales.' },
        { step: '3', title: 'Aprendizaje Experiencial', desc: 'Entrega talleres atractivos con ejercicios prácticos, casos de estudio y aplicación en el mundo real.' },
        { step: '4', title: 'Impacto Sostenido', desc: 'Proporciona apoyo de seguimiento, actividades de refuerzo y medición de transferencia de aprendizaje.' }
      ],

      deliveryTitle: 'Opciones Flexibles de Entrega',
      deliveryOptions: [
        { icon: Users, title: 'Talleres Presenciales', desc: 'Sesiones intensivas cara a cara para profundo compromiso y team building' },
        { icon: MessageSquare, title: 'Formación Virtual', desc: 'Programas en línea interactivos accesibles desde cualquier lugar' },
        { icon: Target, title: 'Aprendizaje Mixto', desc: 'Combinación de virtual y presencial para máxima flexibilidad' },
        { icon: Lightbulb, title: 'Formación de Formadores', desc: 'Certifica facilitadores internos para escalar el impacto' }
      ],

      testimonialsTitle: 'Historias de Éxito de Clientes',
      testimonials: [
        {
          quote: 'La formación de liderazgo transformó nuestro equipo de gestión. Vimos mejoras inmediatas en comunicación, responsabilidad y desempeño del equipo.',
          author: 'VP de Recursos Humanos',
          company: 'Empresa Global de Manufactura'
        },
        {
          quote: 'Altamente práctico y atractivo. Nuestros líderes se fueron con herramientas que pudieron aplicar inmediatamente. La mejor inversión en formación que hemos hecho.',
          author: 'Director de Aprendizaje',
          company: 'Empresa de Tecnología'
        }
      ],

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Se pueden personalizar los programas a nuestra industria?', a: 'Absolutamente. Diseñamos todos los programas alrededor de tus desafíos específicos de la industria, usando casos de estudio relevantes y escenarios de tu contexto empresarial.' },
        { q: '¿Cuál es la duración típica de los programas de formación?', a: 'Los programas van desde talleres de medio día hasta academias de varias semanas. Los formatos más populares son intensivos de 2 días o programas basados en cohortes de 6 sesiones.' },
        { q: '¿Ofrecen formación virtual?', a: 'Sí, ofrecemos opciones de entrega totalmente virtual, presencial e híbrida para satisfacer tus necesidades organizacionales y ubicaciones de participantes.' },
        { q: '¿Cómo miden la efectividad de la formación?', a: 'Utilizamos evaluaciones pre/post, observaciones conductuales, retroalimentación de participantes y métricas de impacto empresarial para medir aprendizaje y aplicación.' }
      ],

      formTitle: 'Diseña Tu Programa de Liderazgo',
      formSubtitle: 'Cuéntanos sobre tus necesidades de formación y crearemos una solución personalizada.',
      submitButton: 'Solicitar Consulta de Programa',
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
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/224b2f504_image.png')", backgroundPosition: 'center 20%' }}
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

      {/* Topics Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            {t.topicsTitle}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {t.topics.map((topic, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-5 border border-blue-200 hover:shadow-lg hover:shadow-blue-500/10 hover:border-blue-300 hover:scale-[1.03] transition-all duration-300">
                <h3 className="font-bold text-gray-900 text-sm mb-2">{topic.title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{topic.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Options */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t.deliveryTitle}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {t.deliveryOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-8 border border-blue-200 shadow-sm hover:shadow-lg hover:shadow-blue-500/10 hover:border-blue-300 transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{option.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{option.desc}</p>
                </div>
              );
            })}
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
              { titleEN: 'Change Management', titleES: 'Manejo del Cambio', descEN: 'Navigate transformation with confidence', descES: 'Navega la transformación con confianza', page: 'LeadershipDevelopmentChangeManagement', color: 'from-blue-500 to-blue-600' },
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
                  <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your training needs' : 'Cuéntanos sobre tus necesidades de formación'}</label>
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
                  alt="Leadership training"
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