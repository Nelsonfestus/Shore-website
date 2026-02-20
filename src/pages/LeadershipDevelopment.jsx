import React, { useState, useEffect, useRef } from 'react';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, ChevronDown, Mail, Phone, Star, Quote, TrendingUp, UserCheck, BookOpen, Trophy, Target, Users, Lightbulb, BarChart, ChevronRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';
import { Helmet } from 'react-helmet-async';

// FAQ Accordion Component
function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-emerald-200/30 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-300">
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

// Animated Counter Component
function AnimatedCounter({ end, suffix = '', prefix = '', duration = 2500 }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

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

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

// Expandable Card Component
function ExpandableCard({ icon: Icon, title, description, details }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-emerald-200/50 overflow-hidden hover:shadow-xl hover:shadow-emerald-500/10 hover:border-emerald-300 hover:scale-[1.02] transition-all duration-300">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 text-left hover:bg-amber-50/30 transition-colors"
      >
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-emerald-500/30">
            <Icon className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{description}</p>
          </div>
          <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 mt-1 ${isExpanded ? 'rotate-180' : ''}`} />
        </div>
      </button>
      {details && (
        <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-96' : 'max-h-0'}`}>
          <div className="px-6 pb-6 border-t border-emerald-100/50 pt-4">
            <p className="text-gray-600 leading-relaxed">{details}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LeadershipDevelopment() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const metaDescription = language === 'es'
    ? 'Shore: Programas de desarrollo de liderazgo que mejoran efectividad 85%. Coaching ejecutivo que aumenta compromiso 40%. 65+ años experiencia.'
    : 'Shore: Leadership development programs that improve effectiveness 85%. Executive coaching that increases engagement 40%. 65+ years experience.';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      heroTitle: 'Leadership Development',
      heroSubtitle: 'Elevate Performance, Engagement & Retention',
      heroDescription: 'Comprehensive programs and executive coaching that transform leaders and drive organizational excellence.',
      getStarted: 'Schedule Consultation',
      
      stats: [
        { value: 85, suffix: '%', label: 'Improvement in Leadership Effectiveness', sub: 'Measured within 6 months' },
        { value: 40, suffix: '%', label: 'Increase in Employee Engagement', sub: 'From developed leaders' },
        { value: 30, suffix: '+', label: 'Years of Experience', sub: 'In leadership development' }
      ],

      overviewTitle: 'Why Leadership Development Matters',
      overviewText: 'In today\'s rapidly changing business environment, effective leadership is the cornerstone of organizational success. Our leadership development programs combine proven methodologies, personalized coaching, and real-world application to create lasting behavioral change and measurable business impact.',
      
      benefitsTitle: 'Program Benefits',
      benefits: [
        'Accelerate leadership readiness and succession planning',
        'Improve team performance and collaboration',
        'Enhance decision-making and strategic thinking',
        'Build a culture of continuous learning and growth',
        'Increase retention of high-potential talent',
        'Drive measurable business results'
      ],

      solutionsTitle: 'Our Leadership Solutions',
      solutions: [
        {
          title: 'Executive Coaching',
          tier: 'EXECUTIVE DEVELOPMENT',
          tagline: 'Personalized transformation for senior leaders',
          description: 'One-on-one coaching with certified executive coaches to accelerate leadership impact and strategic influence.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/3410228ec_image.png',
          commitments: ['92% achieve goals in under 6 months', 'Named senior executive coach', '24/7 support access'],
          features: ['Strategic thinking enhancement', 'Emotional intelligence development', 'Change leadership capabilities', 'C-suite influence strategies'],
          tierColor: 'from-emerald-400 to-emerald-500'
        },
        {
          title: 'Leadership Training Programs',
          tier: 'ACCELERATE',
          tagline: 'Specialized programs for executive leadership',
          description: 'Comprehensive workshops and seminars focused on developing critical leadership competencies and communication skills.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/224b2f504_image.png',
          commitments: ['45% increase in manager effectiveness', 'Customized to company culture', 'Virtual and in-person delivery'],
          features: ['Change management skills', 'Accountability frameworks', 'Conflict resolution', 'Performance management', 'Diversity & inclusion'],
          tierColor: 'from-blue-400 to-blue-500'
        },
        {
          title: 'Change Management',
          tier: 'TRANSFORMATION',
          tagline: 'Reduce resistance, accelerate adoption',
          description: 'Strategic frameworks to lead organizational transformations with reduced resistance and accelerated change adoption.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/4e9e30005_image.png',
          commitments: ['60% reduction in change resistance', 'Proven change methodologies', 'Communication strategy included'],
          features: ['Change readiness assessment', 'Stakeholder engagement', 'Cultural transformation support', 'Implementation roadmap'],
          tierColor: 'from-purple-400 to-purple-500'
        },
        {
          title: 'Professional Development',
          tier: 'GROWTH',
          tagline: 'Personalized training and mentoring',
          description: 'Customized development programs to increase engagement and build high-performing teams at all levels.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/b00ab4a0b_image.png',
          commitments: ['40% increase in employee satisfaction', 'Flexible engagement models', 'Measurable competency growth'],
          features: ['Career development planning', 'Team coaching sessions', 'Skills assessments', 'Mentoring programs'],
          tierColor: 'from-teal-400 to-teal-500'
        },
        {
          title: 'Growth Plans & Succession',
          tier: 'STRATEGIC',
          tagline: 'Retain talent aligned to organizational goals',
          description: 'Strategic development plans that improve talent retention by aligning individual growth with organizational objectives.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/927ffb08c_image.png',
          commitments: ['65% improvement in talent retention', 'Succession planning framework', 'Leadership pipeline development'],
          features: ['High-potential identification', 'Individual development plans', 'Succession readiness', 'Career pathway mapping'],
          tierColor: 'from-amber-400 to-amber-500'
        },
        {
          title: 'Shore University (LMS)',
          tier: 'PLATFORM',
          tagline: 'Access 200+ certified leadership courses',
          description: 'Comprehensive learning platform with experiential content and immediate application to drive 30% average ROI in productivity.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/a3ea226e2_image.png',
          commitments: ['+200 certified courses', '30% average ROI in productivity', 'Partnerships with top business schools'],
          features: ['On-demand learning library', 'Leadership academies', 'Cohort-based programs', 'Certification programs', 'Mobile access'],
          tierColor: 'from-indigo-400 to-indigo-500'
        },
        {
          title: 'Strategic Onboarding',
          tier: 'INTEGRATION',
          tagline: 'Accelerate new leader success in critical first months',
          description: 'Structured onboarding programs that reduce time-to-productivity and ensure seamless integration of executives and leaders into their new roles.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/c73b4bbfc_image.png',
          commitments: ['50% faster time to full productivity', 'Executive mentoring included', '90-day success roadmap'],
          features: ['Cultural integration support', 'Stakeholder mapping & engagement', 'First 90-day action plan', 'Executive mentoring', 'Team alignment sessions'],
          tierColor: 'from-cyan-400 to-cyan-500'
        }
      ],

      processTitle: 'Our Development Approach',
      processSteps: [
        { step: '1', title: 'Assessment & Discovery', desc: 'Evaluate current capabilities, identify development needs, and align with business objectives.' },
        { step: '2', title: 'Customized Design', desc: 'Create tailored development journeys with clear milestones and success metrics.' },
        { step: '3', title: 'Experiential Learning', desc: 'Deliver engaging programs combining coaching, workshops, and real-world application.' },
        { step: '4', title: 'Sustained Impact', desc: 'Ensure lasting change through follow-up, accountability, and measurement.' }
      ],

      impactTitle: 'Measurable Leadership Impact',
      impactStats: [
        { value: 85, suffix: '%', label: 'Leadership Effectiveness', sub: 'Post-program improvement' },
        { value: 70, suffix: '%', label: 'Promotion Rate', sub: 'For program participants' },
        { value: 40, suffix: '%', label: 'Engagement Lift', sub: 'In teams led by participants' }
      ],

      testimonialsTitle: 'Client Success Stories',
      testimonials: [
        {
          quote: 'Shore Group\'s executive coaching helped me navigate a critical transformation. The insights and tools I gained were invaluable.',
          author: 'CEO',
          company: 'Global Technology Firm'
        },
        {
          quote: 'The leadership development program transformed our management team\'s effectiveness. We saw immediate improvements in collaboration and results.',
          author: 'CHRO',
          company: 'Fortune 500 Manufacturing'
        }
      ],

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How long do leadership development programs typically last?', a: 'Program duration varies based on objectives, ranging from 3-month intensive coaching engagements to 12-month comprehensive leadership academies with cohort-based learning.' },
        { q: 'What is your coaching methodology?', a: 'We use evidence-based coaching approaches combining behavioral psychology, neuroscience, and leadership research. All coaches are certified professionals with extensive executive experience.' },
        { q: 'How do you measure program effectiveness?', a: 'We use a comprehensive measurement framework including 360-degree feedback, leadership assessments, business metrics, and stakeholder interviews to track progress and impact.' },
        { q: 'Can programs be delivered virtually?', a: 'Yes, we offer flexible delivery models including in-person, virtual, and hybrid formats while maintaining program quality and engagement.' }
      ],

      formTitle: 'Transform Your Leadership',
      formSubtitle: 'Tell us about your leadership development needs and we\'ll design a solution.',
      submitButton: 'Request Consultation',
      preferToTalk: 'Prefer to Talk?',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      heroTitle: 'Desarrollo de Liderazgo',
      heroSubtitle: 'Eleva Desempeño, Compromiso y Retención',
      heroDescription: 'Programas integrales y coaching ejecutivo que transforman líderes e impulsan la excelencia organizacional.',
      getStarted: 'Agendar Consulta',
      
      stats: [
        { value: 85, suffix: '%', label: 'Mejora en Efectividad de Liderazgo', sub: 'Medido en 6 meses' },
        { value: 40, suffix: '%', label: 'Aumento en Compromiso de Empleados', sub: 'De líderes desarrollados' },
        { value: 30, suffix: '+', label: 'Años de Experiencia', sub: 'En desarrollo de liderazgo' }
      ],

      overviewTitle: 'Por Qué Elegirnos',
      overviewText: 'En el entorno empresarial actual que cambia rápidamente, el liderazgo efectivo es la piedra angular del éxito organizacional. Nuestros programas de desarrollo de liderazgo combinan metodologías probadas, coaching personalizado y aplicación en el mundo real para crear un cambio de comportamiento duradero e impacto empresarial medible.',
      
      benefitsTitle: 'Beneficios del Programa',
      benefits: [
        'Acelerar la preparación de liderazgo y planificación de sucesión',
        'Mejorar el desempeño del equipo y la colaboración',
        'Mejorar la toma de decisiones y el pensamiento estratégico',
        'Construir una cultura de aprendizaje y crecimiento continuo',
        'Aumentar la retención de talento de alto potencial',
        'Impulsar resultados empresariales medibles'
      ],

      solutionsTitle: 'Nuestras Soluciones de Liderazgo',
      solutions: [
        {
          title: 'Coaching Ejecutivo',
          tier: 'DESARROLLO EJECUTIVO',
          tagline: 'Transformación personalizada para líderes senior',
          description: 'Coaching uno a uno con coaches ejecutivos certificados para acelerar el impacto de liderazgo e influencia estratégica.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/3410228ec_image.png',
          commitments: ['92% logran objetivos en menos de 6 meses', 'Coach ejecutivo senior asignado', 'Acceso de soporte 24/7'],
          features: ['Mejora de pensamiento estratégico', 'Desarrollo de inteligencia emocional', 'Capacidades de liderazgo del cambio', 'Estrategias de influencia C-suite'],
          tierColor: 'from-emerald-400 to-emerald-500'
        },
        {
          title: 'Formación de Líderes',
          tier: 'ACELERA',
          tagline: 'Programas especializados de liderazgo ejecutivo',
          description: 'Talleres y seminarios integrales enfocados en desarrollar competencias críticas de liderazgo y habilidades de comunicación.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/224b2f504_image.png',
          commitments: ['45% aumento en efectividad de gerentes', 'Personalizado a cultura empresarial', 'Entrega virtual y presencial'],
          features: ['Habilidades de gestión del cambio', 'Marcos de responsabilidad', 'Resolución de conflictos', 'Gestión del desempeño', 'Diversidad e inclusión'],
          tierColor: 'from-blue-400 to-blue-500'
        },
        {
          title: 'Manejo del Cambio',
          tier: 'TRANSFORMACIÓN',
          tagline: 'Reduce resistencia, acelera adopción',
          description: 'Marcos estratégicos para liderar transformaciones organizacionales con resistencia reducida y adopción acelerada del cambio.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/4e9e30005_image.png',
          commitments: ['60% reducción en resistencia al cambio', 'Metodologías de cambio probadas', 'Estrategia de comunicación incluida'],
          features: ['Evaluación de disponibilidad al cambio', 'Compromiso de stakeholders', 'Soporte de transformación cultural', 'Hoja de ruta de implementación'],
          tierColor: 'from-purple-400 to-purple-500'
        },
        {
          title: 'Desarrollo Profesional',
          tier: 'CRECIMIENTO',
          tagline: 'Capacitación personalizada y mentoría',
          description: 'Programas de desarrollo personalizados para aumentar el compromiso y construir equipos de alto rendimiento en todos los niveles.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/b00ab4a0b_image.png',
          commitments: ['40% aumento en satisfacción de empleados', 'Modelos de compromiso flexibles', 'Crecimiento de competencias medible'],
          features: ['Planificación de desarrollo de carrera', 'Sesiones de coaching de equipo', 'Evaluaciones de habilidades', 'Programas de mentoría'],
          tierColor: 'from-teal-400 to-teal-500'
        },
        {
          title: 'Planes de Crecimiento y Sucesión',
          tier: 'ESTRATÉGICO',
          tagline: 'Retén talento alineado a objetivos organizacionales',
          description: 'Planes de desarrollo estratégico que mejoran la retención de talento alineando el crecimiento individual con objetivos organizacionales.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/927ffb08c_image.png',
          commitments: ['65% mejora en retención de talento', 'Marco de planificación de sucesión', 'Desarrollo de pipeline de liderazgo'],
          features: ['Identificación de alto potencial', 'Planes de desarrollo individual', 'Disponibilidad de sucesión', 'Mapeo de trayectorias profesionales'],
          tierColor: 'from-amber-400 to-amber-500'
        },
        {
          title: 'Shore University (LMS)',
          tier: 'PLATAFORMA',
          tagline: 'Accede a más de 200 cursos certificados de liderazgo',
          description: 'Plataforma de aprendizaje integral con contenido experiencial y aplicación inmediata para impulsar 30% de ROI promedio en productividad.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/a3ea226e2_image.png',
          commitments: ['+200 cursos certificados', '30% ROI promedio en productividad', 'Alianzas con las mejores escuelas de negocios'],
          features: ['Biblioteca de aprendizaje bajo demanda', 'Academias de liderazgo', 'Programas basados en cohortes', 'Programas de certificación', 'Acceso móvil'],
          tierColor: 'from-indigo-400 to-indigo-500'
        },
        {
          title: 'Onboarding Estratégico',
          tier: 'INTEGRACIÓN',
          tagline: 'Acelera el éxito de nuevos líderes en primeros meses críticos',
          description: 'Programas estructurados de onboarding que reducen el tiempo de productividad y aseguran la integración perfecta de ejecutivos y líderes en sus nuevos roles.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/c73b4bbfc_image.png',
          commitments: ['50% más rápido a productividad completa', 'Mentoría ejecutiva incluida', 'Hoja de ruta de éxito de 90 días'],
          features: ['Soporte de integración cultural', 'Mapeo y compromiso de stakeholders', 'Plan de acción primeros 90 días', 'Mentoría ejecutiva', 'Sesiones de alineación de equipo'],
          tierColor: 'from-cyan-400 to-cyan-500'
        }
      ],

      processTitle: 'Nuestro Enfoque de Desarrollo',
      processSteps: [
        { step: '1', title: 'Evaluación y Descubrimiento', desc: 'Evaluar capacidades actuales, identificar necesidades de desarrollo y alinear con objetivos empresariales.' },
        { step: '2', title: 'Diseño Personalizado', desc: 'Crear jornadas de desarrollo personalizadas con hitos claros y métricas de éxito.' },
        { step: '3', title: 'Aprendizaje Experiencial', desc: 'Entregar programas atractivos que combinan coaching, talleres y aplicación en el mundo real.' },
        { step: '4', title: 'Impacto Sostenido', desc: 'Asegurar cambio duradero a través del seguimiento, responsabilidad y medición.' }
      ],

      impactTitle: 'Impacto Medible del Liderazgo',
      impactStats: [
        { value: 85, suffix: '%', label: 'Efectividad de Liderazgo', sub: 'Mejora post-programa' },
        { value: 70, suffix: '%', label: 'Tasa de Promoción', sub: 'Para participantes del programa' },
        { value: 40, suffix: '%', label: 'Aumento de Compromiso', sub: 'En equipos liderados por participantes' }
      ],

      testimonialsTitle: 'Historias de Éxito de Clientes',
      testimonials: [
        {
          quote: 'El coaching ejecutivo de Shore Group me ayudó a navegar una transformación crítica. Los insights y herramientas que obtuve fueron invaluables.',
          author: 'CEO',
          company: 'Firma Global de Tecnología'
        },
        {
          quote: 'El programa de desarrollo de liderazgo transformó la efectividad de nuestro equipo de gestión. Vimos mejoras inmediatas en colaboración y resultados.',
          author: 'CHRO',
          company: 'Manufactura Fortune 500'
        }
      ],

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Cuánto tiempo duran típicamente los programas de desarrollo de liderazgo?', a: 'La duración del programa varía según los objetivos, desde compromisos de coaching intensivos de 3 meses hasta academias de liderazgo integrales de 12 meses con aprendizaje basado en cohortes.' },
        { q: '¿Cuál es su metodología de coaching?', a: 'Utilizamos enfoques de coaching basados en evidencia que combinan psicología conductual, neurociencia e investigación de liderazgo. Todos los coaches son profesionales certificados con amplia experiencia ejecutiva.' },
        { q: '¿Cómo miden la efectividad del programa?', a: 'Utilizamos un marco de medición integral que incluye retroalimentación 360 grados, evaluaciones de liderazgo, métricas empresariales y entrevistas con stakeholders para rastrear el progreso y el impacto.' },
        { q: '¿Se pueden entregar los programas virtualmente?', a: 'Sí, ofrecemos modelos de entrega flexibles que incluyen formatos presenciales, virtuales e híbridos mientras mantenemos la calidad y el compromiso del programa.' }
      ],

      formTitle: 'Transforma Tu Liderazgo',
      formSubtitle: 'Cuéntanos sobre tus necesidades de desarrollo de liderazgo y diseñaremos una solución.',
      submitButton: 'Solicitar Consulta',
      preferToTalk: '¿Prefieres Hablar?',
      responseTime: 'Respondemos en 24 horas'
    }
  };

  const t = content[language];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    
    try {
      await fetch('https://formsubmit.co/auren22@gmail.com', {
        method: 'POST',
        body: formData,
      });
      
      setIsSubmitted(true);
      e.target.reset();
    } catch (error) {
      alert(language === 'en' ? 'Failed to send message. Please try again.' : 'Error al enviar el mensaje. Intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{language === 'es' ? 'Shore - Desarrollo de Liderazgo' : 'Shore - Leadership Development'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Desarrollo de Liderazgo' : 'Shore - Leadership Development'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Desarrollo de Liderazgo' : 'Shore - Leadership Development'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>

      <StickyCTABar scrollThreshold={600} />
      <WhatsAppFloatButton phoneNumber="15551234567" />

      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/e23ca5475_image.png')`,
            filter: 'brightness(1.1) contrast(1.15) saturate(1.1)'
          }}
        />
        
        {/* Refined gradient overlays - lighter for more image visibility */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 via-slate-800/30 to-slate-900/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-slate-900/25"></div>
        
        {/* Softer vignette for natural focus */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.15) 75%, rgba(0,0,0,0.4) 100%)' }}></div>
        
        {/* Subtle accent line at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight"
            style={{ 
              textShadow: '0 4px 20px rgba(0,0,0,0.9), 0 2px 10px rgba(0,0,0,0.8), 0 8px 40px rgba(0,0,0,0.6), 0 0 80px rgba(16,185,129,0.3)'
            }}
          >
            {t.heroTitle}
          </h1>
          <p 
            className="text-2xl text-white/95 mb-3 font-light tracking-wide"
            style={{ 
              textShadow: '0 3px 15px rgba(0,0,0,0.85), 0 1px 8px rgba(0,0,0,0.7), 0 6px 30px rgba(0,0,0,0.5)'
            }}
          >
            {t.heroSubtitle}
          </p>
          <p 
            className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed mb-8"
            style={{ 
              textShadow: '0 2px 12px rgba(0,0,0,0.8), 0 1px 6px rgba(0,0,0,0.6)'
            }}
          >
            {t.heroDescription}
          </p>
          <Button 
            size="lg"
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-10 py-6 text-base tracking-wide shadow-2xl shadow-emerald-500/30 transition-all duration-500 rounded-full hover:scale-[1.03]"
            onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
          >
            {t.getStarted}
          </Button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-slate-100 via-slate-50 to-white relative overflow-hidden">
        {/* Subtle background */}
        <div 
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2944&auto=format&fit=crop")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(100%)'
          }}
        />
        
        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-100/40 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {t.stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color: '#F97316' }}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2500} />
                </div>
                <div className="text-blue-600 text-sm font-medium tracking-wide uppercase">
                  {stat.label}
                </div>
                {stat.sub && (
                  <div className="text-gray-400 text-xs mt-1">
                    {stat.sub}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16">
            {t.overviewTitle}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8">
            {t.benefits.map((benefit, index) => {
              const icons = [Target, Users, Lightbulb, BookOpen, Trophy, BarChart];
              const Icon = icons[index % icons.length];
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-100 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions Section - Card Style */}
      <section className="py-24 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t.solutionsTitle}
            </h2>
            <p className="text-gray-400 text-lg">
              {language === 'en' 
                ? 'Comprehensive solutions tailored to your organizational needs'
                : 'Soluciones integrales adaptadas a las necesidades de tu organización'}
            </p>
          </div>

          <div className="flex justify-center">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
              {t.solutions.map((solution, index) => {
                const pageRoutes = [
                  'LeadershipDevelopmentExecutiveCoaching',
                  'LeadershipDevelopmentTraining',
                  'LeadershipDevelopmentChangeManagement',
                  'LeadershipDevelopmentProfessional',
                  'LeadershipDevelopmentGrowthPlans',
                  'LeadershipDevelopmentShoreUniversity',
                  'LeadershipDevelopmentStrategicOnboarding'
                ];
                return (
                <Link
                  key={index}
                  to={createPageUrl(pageRoutes[index])}
                  className="group bg-[#0A1628] border border-white/10 rounded-2xl overflow-hidden hover:border-emerald-400/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all duration-300 cursor-pointer flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-52 m-3 mb-0 overflow-hidden rounded-xl">
                    <img 
                      src={solution.image} 
                      alt={solution.title}
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${index === 0 ? 'object-[center_40%]' : index === 1 || index === 3 ? 'object-[center_20%]' : ''}`}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 pt-4 flex flex-col flex-grow">
                    {/* Tier Badge */}
                    <div className="mb-3">
                      <span className={`inline-block px-3 py-1 text-xs font-bold tracking-widest text-white bg-gradient-to-r ${solution.tierColor} rounded-full shadow-lg`}>
                        {solution.tier}
                      </span>
                      <p className="text-gray-500 text-xs mt-1.5 italic">{solution.tagline}</p>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">{solution.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">{solution.description}</p>

                    {/* Commitments/Guarantees */}
                    {solution.commitments && (
                      <div className="mb-4 p-3 rounded-xl bg-gradient-to-r from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20">
                        <ul className="space-y-2">
                          {solution.commitments.map((commitment, idx) => (
                            <li key={idx} className="flex items-center text-emerald-300 text-sm font-medium">
                              <Check className="w-4 h-4 mr-2 flex-shrink-0 text-emerald-400" />
                              {commitment}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Features */}
                    <ul className="space-y-2 mb-4">
                      {solution.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-300 text-sm">
                          <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center mr-2 flex-shrink-0">
                            <Check className="w-3 h-3 text-emerald-400" />
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Arrow Button - pushed to bottom */}
                    <div className="flex justify-end mt-auto">
                      <div 
                        className="w-10 h-10 rounded-full bg-emerald-500 hover:bg-emerald-600 group-hover:scale-110 flex items-center justify-center transition-all shadow-lg shadow-emerald-500/30"
                      >
                        <ChevronRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
              })}
            </div>
          </div>

          {/* Post-program support note */}
          <div className="mt-12 text-center">
            <p className="text-gray-300 text-sm font-medium">
              {language === 'en' 
                ? '✓ All programs include post-engagement support and impact measurement'
                : '✓ Todos los programas incluyen apoyo post-compromiso y medición de impacto'}
            </p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-white via-emerald-50/30 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">{t.processTitle}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/30">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-24 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t.impactTitle}</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {t.impactStats.map((stat, index) => (
              <div key={index} className="text-center p-8 rounded-2xl bg-white border border-emerald-200 shadow-lg hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-300 hover:scale-[1.05] hover:-translate-y-2 transition-all duration-300 group">
                <div className="text-5xl font-bold text-emerald-600 mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-gray-900 font-semibold text-lg mb-1">{stat.label}</div>
                <div className="text-gray-500 text-sm">{stat.sub}</div>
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

              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {language === 'en' ? 'Thank you!' : '¡Gracias!'}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {language === 'en' 
                      ? "We've received your message and will get back to you shortly." 
                      : 'Hemos recibido tu mensaje y nos pondremos en contacto pronto.'}
                  </p>
                  <Button 
                    onClick={() => setIsSubmitted(false)}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white"
                  >
                    {language === 'en' ? 'Send another message' : 'Enviar otro mensaje'}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_subject" value="Leadership Development Form Submission" />
                  <input type="hidden" name="_cc" value="info@shore.com.mx" />
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Full Name' : 'Nombre Completo'}</label>
                      <Input 
                        name="full_name"
                        className="bg-white border-gray-300 text-gray-900 focus:border-emerald-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">Email</label>
                      <Input 
                        name="email"
                        type="email"
                        className="bg-white border-gray-300 text-gray-900 focus:border-emerald-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Company' : 'Empresa'}</label>
                      <Input 
                        name="company"
                        className="bg-white border-gray-300 text-gray-900 focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Phone' : 'Teléfono'}</label>
                      <Input 
                        name="phone"
                        type="tel"
                        className="bg-white border-gray-300 text-gray-900 focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your needs' : 'Cuéntanos sobre tus necesidades'}</label>
                    <Textarea 
                      name="message"
                      className="bg-white border-gray-300 text-gray-900 min-h-[120px] focus:border-emerald-500"
                    />
                  </div>

                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-6 text-lg"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        {language === 'en' ? 'Sending...' : 'Enviando...'}
                      </div>
                    ) : (
                      <>
                        <Mail className="w-5 h-5 mr-2" />
                        {t.submitButton}
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden bg-gray-100">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/000954664_image.png"
                  alt="Leadership development"
                  className="w-full h-[300px] object-contain"
                />
              </div>

              <div className="bg-[#0F1B2E] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">{t.preferToTalk}</h3>
                <div className="space-y-4">
                  <a href="tel:+525563267800" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-emerald-400" />
                    </div>
                    <span>+52 (55) 6326 7800</span>
                  </a>
                  <a href="mailto:info@shore.com.mx" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-emerald-400" />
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