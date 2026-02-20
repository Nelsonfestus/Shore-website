import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronDown, ChevronRight, Phone, Mail, Star, Quote, BookOpen, Play, Award, Users, Smartphone, GraduationCap, Target, TrendingUp, MessageSquare, Brain, Zap, GitBranch, CheckCircle, Lightbulb, Shield, BarChart3, MessageCircle, Briefcase, Calculator, PieChart, Globe } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-indigo-200/30 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-indigo-300 transition-all duration-300">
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

export default function ShoreUniversity() {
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
      breadcrumb: ['Home', 'Solutions', 'Leadership Development', 'Shore University (LMS)'],
      heroTitle: 'Shore University (LMS)',
      heroSubtitle: 'World-Class Leadership Learning Platform',
      heroDescription: 'Access 200+ certified courses with experiential content and immediate application to drive 30% average ROI in productivity.',
      getStarted: 'Explore Platform',
      
      stats: [
        { value: 200, suffix: '+', label: 'Certified Courses', sub: 'From top business schools' },
        { value: 30, suffix: '%', label: 'Average ROI', sub: 'Productivity improvement' },
        { value: 95, suffix: '%', label: 'Completion Rate', sub: 'High engagement learning' }
      ],

      featuresTitle: 'Platform Features',
      features: [
        { icon: BookOpen, title: 'On-Demand Library', desc: 'Extensive catalog of leadership, management, and technical courses available 24/7' },
        { icon: GraduationCap, title: 'Leadership Academies', desc: 'Structured multi-week programs with cohort-based learning and peer collaboration' },
        { icon: Users, title: 'Cohort Programs', desc: 'Group learning experiences that build networks and accelerate development' },
        { icon: Award, title: 'Certification Programs', desc: 'Recognized credentials upon completion of comprehensive learning pathways' },
        { icon: Smartphone, title: 'Mobile Access', desc: 'Learn anywhere, anytime on any device with seamless mobile experience' },
        { icon: Play, title: 'Interactive Content', desc: 'Engaging videos, simulations, case studies, and real-world application exercises' }
      ],

      contentAreasTitle: 'Learning Content Areas',
      contentAreas: [
        { icon: Target, title: 'Leadership & Management', color: 'from-purple-500 to-indigo-600' },
        { icon: TrendingUp, title: 'Strategic Thinking', color: 'from-blue-500 to-cyan-600' },
        { icon: MessageSquare, title: 'Communication Skills', color: 'from-green-500 to-emerald-600' },
        { icon: Brain, title: 'Emotional Intelligence', color: 'from-pink-500 to-rose-600' },
        { icon: Zap, title: 'Change Leadership', color: 'from-orange-500 to-amber-600' },
        { icon: Users, title: 'Team Performance', color: 'from-teal-500 to-cyan-600' },
        { icon: CheckCircle, title: 'Decision Making', color: 'from-indigo-500 to-purple-600' },
        { icon: Lightbulb, title: 'Innovation & Creativity', color: 'from-yellow-500 to-orange-600' },
        { icon: Shield, title: 'Conflict Resolution', color: 'from-red-500 to-pink-600' },
        { icon: BarChart3, title: 'Performance Management', color: 'from-blue-600 to-indigo-700' },
        { icon: MessageCircle, title: 'Coaching & Mentoring', color: 'from-emerald-500 to-green-600' },
        { icon: Briefcase, title: 'Project Management', color: 'from-slate-500 to-gray-600' },
        { icon: Calculator, title: 'Financial Acumen', color: 'from-cyan-500 to-blue-600' },
        { icon: PieChart, title: 'Data-Driven Leadership', color: 'from-violet-500 to-purple-600' },
        { icon: Globe, title: 'Diversity & Inclusion', color: 'from-fuchsia-500 to-pink-600' },
        { icon: Award, title: 'Personal Effectiveness', color: 'from-amber-500 to-yellow-600' }
      ],

      partnershipsTitle: 'Academic & Industry Partnerships',
      partnershipsText: 'Shore University partners with leading business schools and industry experts to deliver cutting-edge content that combines academic rigor with practical application.',

      testimonialsTitle: 'Client Success Stories',
      testimonials: [
        {
          quote: 'Shore University transformed how we develop leaders. The on-demand content and cohort programs accelerated development while fitting into busy schedules.',
          author: 'Chief Learning Officer',
          company: 'Global Manufacturing Company'
        },
        {
          quote: 'The measurable ROI has been outstanding. We saw a 30% increase in team productivity and significant improvements in leadership capabilities.',
          author: 'VP of Organizational Development',
          company: 'Technology Services Firm'
        }
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How is content delivered?', a: 'Content is delivered through our cloud-based platform accessible via web browser or mobile app. Courses include video lessons, interactive exercises, assessments, and downloadable resources.' },
        { q: 'Can we customize content for our organization?', a: 'Yes, we can white-label the platform, add your custom content, and create organization-specific learning paths aligned with your competency models and culture.' },
        { q: 'How do you measure learning effectiveness?', a: 'We track completion rates, assessment scores, time-to-competency, application on the job, and business impact metrics. Advanced analytics dashboards provide real-time insights.' },
        { q: 'What is the implementation timeline?', a: 'Standard implementation takes 4-6 weeks including platform setup, content configuration, user provisioning, and administrator training.' }
      ],

      formTitle: 'Transform Your Learning Strategy',
      formSubtitle: 'Tell us about your learning needs and we\'ll demonstrate the platform.',
      submitButton: 'Request Platform Demo',
      preferToTalk: 'Prefer to Talk?',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Desarrollo de Liderazgo', 'Shore University (LMS)'],
      heroTitle: 'Shore University (LMS)',
      heroSubtitle: 'Plataforma de Aprendizaje de Liderazgo de Clase Mundial',
      heroDescription: 'Accede a más de 200 cursos certificados con contenido experiencial y aplicación inmediata para impulsar 30% de ROI promedio en productividad.',
      getStarted: 'Explorar Plataforma',
      
      stats: [
        { value: 200, suffix: '+', label: 'Cursos Certificados', sub: 'De las mejores escuelas de negocios' },
        { value: 30, suffix: '%', label: 'ROI Promedio', sub: 'Mejora de productividad' },
        { value: 95, suffix: '%', label: 'Tasa de Finalización', sub: 'Aprendizaje de alto compromiso' }
      ],

      featuresTitle: 'Características de la Plataforma',
      features: [
        { icon: BookOpen, title: 'Biblioteca Bajo Demanda', desc: 'Catálogo extenso de cursos de liderazgo, gestión y técnicos disponibles 24/7' },
        { icon: GraduationCap, title: 'Academias de Liderazgo', desc: 'Programas estructurados de varias semanas con aprendizaje basado en cohortes y colaboración entre pares' },
        { icon: Users, title: 'Programas de Cohorte', desc: 'Experiencias de aprendizaje grupal que construyen redes y aceleran el desarrollo' },
        { icon: Award, title: 'Programas de Certificación', desc: 'Credenciales reconocidas al completar rutas de aprendizaje integrales' },
        { icon: Smartphone, title: 'Acceso Móvil', desc: 'Aprende en cualquier lugar, en cualquier momento en cualquier dispositivo con experiencia móvil perfecta' },
        { icon: Play, title: 'Contenido Interactivo', desc: 'Videos atractivos, simulaciones, casos de estudio y ejercicios de aplicación en el mundo real' }
      ],

      contentAreasTitle: 'Áreas de Contenido de Aprendizaje',
      contentAreas: [
        { icon: Target, title: 'Liderazgo y Gestión', color: 'from-purple-500 to-indigo-600' },
        { icon: TrendingUp, title: 'Pensamiento Estratégico', color: 'from-blue-500 to-cyan-600' },
        { icon: MessageSquare, title: 'Habilidades de Comunicación', color: 'from-green-500 to-emerald-600' },
        { icon: Brain, title: 'Inteligencia Emocional', color: 'from-pink-500 to-rose-600' },
        { icon: Zap, title: 'Liderazgo del Cambio', color: 'from-orange-500 to-amber-600' },
        { icon: Users, title: 'Desempeño de Equipo', color: 'from-teal-500 to-cyan-600' },
        { icon: CheckCircle, title: 'Toma de Decisiones', color: 'from-indigo-500 to-purple-600' },
        { icon: Lightbulb, title: 'Innovación y Creatividad', color: 'from-yellow-500 to-orange-600' },
        { icon: Shield, title: 'Resolución de Conflictos', color: 'from-red-500 to-pink-600' },
        { icon: BarChart3, title: 'Gestión del Desempeño', color: 'from-blue-600 to-indigo-700' },
        { icon: MessageCircle, title: 'Coaching y Mentoría', color: 'from-emerald-500 to-green-600' },
        { icon: Briefcase, title: 'Gestión de Proyectos', color: 'from-slate-500 to-gray-600' },
        { icon: Calculator, title: 'Perspicacia Financiera', color: 'from-cyan-500 to-blue-600' },
        { icon: PieChart, title: 'Liderazgo Basado en Datos', color: 'from-violet-500 to-purple-600' },
        { icon: Globe, title: 'Diversidad e Inclusión', color: 'from-fuchsia-500 to-pink-600' },
        { icon: Award, title: 'Efectividad Personal', color: 'from-amber-500 to-yellow-600' }
      ],

      partnershipsTitle: 'Asociaciones Académicas e Industriales',
      partnershipsText: 'Shore University se asocia con las principales escuelas de negocios y expertos de la industria para entregar contenido de vanguardia que combina rigor académico con aplicación práctica.',

      testimonialsTitle: 'Historias de Éxito de Clientes',
      testimonials: [
        {
          quote: 'Shore University transformó cómo desarrollamos líderes. El contenido bajo demanda y los programas de cohorte aceleraron el desarrollo mientras se ajustan a horarios ocupados.',
          author: 'Director de Aprendizaje',
          company: 'Empresa Global de Manufactura'
        },
        {
          quote: 'El ROI medible ha sido excepcional. Vimos un aumento del 30% en productividad del equipo y mejoras significativas en capacidades de liderazgo.',
          author: 'VP de Desarrollo Organizacional',
          company: 'Firma de Servicios de Tecnología'
        }
      ],

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Cómo se entrega el contenido?', a: 'El contenido se entrega a través de nuestra plataforma basada en la nube accesible vía navegador web o aplicación móvil. Los cursos incluyen lecciones en video, ejercicios interactivos, evaluaciones y recursos descargables.' },
        { q: '¿Podemos personalizar el contenido para nuestra organización?', a: 'Sí, podemos personalizar la plataforma con marca blanca, agregar tu contenido personalizado y crear rutas de aprendizaje específicas de la organización alineadas con tus modelos de competencia y cultura.' },
        { q: '¿Cómo miden la efectividad del aprendizaje?', a: 'Rastreamos tasas de finalización, puntajes de evaluación, tiempo hasta competencia, aplicación en el trabajo y métricas de impacto empresarial. Los paneles de análisis avanzados proporcionan insights en tiempo real.' },
        { q: '¿Cuál es el cronograma de implementación?', a: 'La implementación estándar toma 4-6 semanas incluyendo configuración de plataforma, configuración de contenido, provisión de usuarios y capacitación de administradores.' }
      ],

      formTitle: 'Transforma Tu Estrategia de Aprendizaje',
      formSubtitle: 'Cuéntanos sobre tus necesidades de aprendizaje y demostraremos la plataforma.',
      submitButton: 'Solicitar Demo de Plataforma',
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
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-indigo-500/5"></div>
        <div className="max-w-7xl mx-auto px-6 py-4 relative z-10">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            {t.breadcrumb.map((crumb, index) => (
              <React.Fragment key={index}>
                {index > 0 && <ChevronRight className="w-4 h-4 text-slate-400" />}
                {index < t.breadcrumb.length - 1 ? (
                  <Link 
                    to={createPageUrl(crumb === 'Home' || crumb === 'Inicio' ? 'Home' : crumb === 'Solutions' || crumb === 'Soluciones' ? 'Home' : 'LeadershipDevelopment')} 
                    className="hover:text-indigo-600 transition-all duration-200 hover:underline underline-offset-4 relative group"
                  >
                    {crumb}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 group-hover:w-full transition-all duration-300"></span>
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
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/a3ea226e2_image.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/85 via-indigo-800/80 to-purple-900/85"></div>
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

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            {t.featuresTitle}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-8 border border-indigo-200 shadow-sm hover:shadow-lg hover:shadow-indigo-500/10 hover:border-indigo-300 transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center mb-4 shadow-lg shadow-indigo-500/30">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Content Areas */}
      <section className="py-24 bg-gradient-to-br from-indigo-50 via-purple-50/30 to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t.contentAreasTitle}</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {language === 'en' ? 'Comprehensive curriculum covering essential leadership competencies' : 'Currículum integral que cubre competencias esenciales de liderazgo'}
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.contentAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div 
                  key={index} 
                  className="group relative bg-white rounded-2xl p-6 border border-gray-200/60 hover:border-transparent shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-default overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-all duration-500 rounded-full blur-2xl" style={{background: `linear-gradient(to bottom right, ${area.color})`}}></div>
                  
                  <div className="relative z-10 flex flex-col items-center text-center space-y-3">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${area.color} flex items-center justify-center shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500 relative`}>
                      <Icon className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    <h3 className="font-bold text-gray-900 text-sm leading-tight group-hover:text-indigo-700 transition-colors duration-300">
                      {area.title}
                    </h3>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm">
              {language === 'en' ? '...and many more topics tailored to your organization\'s needs' : '...y muchos más temas adaptados a las necesidades de tu organización'}
            </p>
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">{t.partnershipsTitle}</h2>
          <p className="text-lg text-gray-600 leading-relaxed">{t.partnershipsText}</p>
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
              { titleEN: 'Growth Plans & Succession', titleES: 'Planes de Crecimiento y Sucesión', descEN: 'Build leadership pipelines and retain talent', descES: 'Construye pipelines de liderazgo y retén talento', page: 'LeadershipDevelopmentGrowthPlans', color: 'from-amber-500 to-amber-600' },
              { titleEN: 'Strategic Onboarding', titleES: 'Onboarding Estratégico', descEN: 'Accelerate new leader success', descES: 'Acelera el éxito de nuevos líderes', page: 'LeadershipDevelopmentStrategicOnboarding', color: 'from-cyan-500 to-cyan-600' }
            ].map((service, index) => (
              <div
                key={index}
                onClick={() => navigate(createPageUrl(service.page))}
                className="group bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-gray-200 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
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
      <section className="py-24 bg-gradient-to-br from-indigo-50 to-white">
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
      <section id="contact-form" className="py-24 bg-gradient-to-br from-indigo-50 to-white">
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
                      className="bg-white border-gray-300 text-gray-900 focus:border-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">Email</label>
                    <Input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-indigo-500"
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
                      className="bg-white border-gray-300 text-gray-900 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Phone' : 'Teléfono'}</label>
                    <Input 
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-white border-gray-300 text-gray-900 focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your learning needs' : 'Cuéntanos sobre tus necesidades de aprendizaje'}</label>
                  <Textarea 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-white border-gray-300 text-gray-900 min-h-[120px] focus:border-indigo-500"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-6 text-lg"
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
                  alt="Shore University"
                  className="w-full h-[300px] object-contain"
                />
              </div>

              <div className="bg-[#0F1B2E] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">{t.preferToTalk}</h3>
                <div className="space-y-4">
                  <a href="tel:+525550898851" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-indigo-400" />
                    </div>
                    <span>+52 (55) 5089 8851</span>
                  </a>
                  <a href="mailto:info@shore.com.mx" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-indigo-400" />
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