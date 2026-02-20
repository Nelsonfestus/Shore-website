import React, { useState, useEffect, useRef } from 'react';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Phone, Mail, Check, Star, Quote, ChevronDown, ArrowUpRight, TrendingUp, Users, Target, Shield, Brain, Server, Gamepad2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';
import { Helmet } from 'react-helmet-async';

// FAQ Accordion Component
function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48' : 'max-h-0'}`}>
        <p className="px-5 pb-5 text-gray-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

// Animated Counter Component
function AnimatedCounter({ end, suffix = '', duration = 2500 }) {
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

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Assessment() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const metaDescription = language === 'es'
    ? 'Shore: Evaluaciones de talento que reducen rotación 58%. Decisiones basadas en datos. Metodología certificada. 95% precisión. 65+ años.'
    : 'Shore: Talent assessments that reduce turnover 58%. Data-driven decisions. Certified methodology. 95% accuracy. 65+ years.';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      heroTitle: 'Talent Assessment',
      heroSubtitle: 'Unlock your organization\'s strategic talent potential.',
      heroDescription: 'Scientifically validated assessments that reveal potential, optimize strategic decisions, and maximize performance.',
      getStarted: 'Schedule Consultation',
      stats: [
        { value: 75, suffix: '%', label: 'Fortune 500 Companies', sub: 'Utilize Hogan Assessments we offer' },
        { value: 95, suffix: '%', label: 'Predictive Accuracy', sub: 'In talent selection and development' },
        { value: 60, suffix: '+', label: 'Years of Experience', sub: 'Backing our methodologies' }
      ],
      whyChooseTitle: 'Why Choose Our Assessment Solutions',
      whyChooseSubtitle: 'Six decades of excellence delivering measurable results',
      whyChooseItems: [
        { icon: TrendingUp, title: 'Increase productivity by 22%+', desc: 'Data-driven insights powered by AI and Big Data transform individual potential into measurable collective success.' },
        { icon: Users, title: 'Strengthen leadership and succession', desc: 'Identify and develop leaders for future challenges with scientifically validated assessments.' },
        { icon: Target, title: 'Optimize precision in talent decisions', desc: 'Reduce hiring errors by 50%+ with strategic intelligence for effective recruitment and selection.' },
        { icon: Shield, title: 'Reduce costs and turnover', desc: 'Lower replacement costs by 30%+ and minimize errors through predictive talent analytics.' },
        { 
          icon: null,
          title: 'Historical Leadership', 
          desc: '60+ years pioneering psychometric assessments in Latin America with proven methodologies.',
          stat: '60+ Years'
        },
        { 
          icon: null,
          title: 'Certified Consultants', 
          desc: 'Team of certified Hogan and assessment experts delivering world-class insights.',
          stat: 'Certified Team'
        },
        { 
          icon: null,
          title: 'Personalized Feedback', 
          desc: 'One-on-one feedback sessions ensuring actionable insights and development plans.',
          stat: '1-on-1 Sessions'
        },
        { 
          icon: null,
          title: 'AI-Powered Analytics', 
          desc: 'Advanced algorithms integrate Big Data for predictive talent intelligence.',
          stat: 'AI + Big Data'
        }
      ],
      solutionsTitle: 'Our Solutions',
      solutions: [
        {
          title: 'Custom Talent Assessments',
          tagline: 'Personalized design for precise results',
          description: 'Design adapted to your specific needs for accurate and relevant evaluations.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/66d68bc07_image.png',
          badge: 'CUSTOM',
          badgeColor: 'from-blue-400 to-blue-500',
          features: ['Tailored to organizational needs', 'Precise and relevant results', 'Strategic talent alignment']
        },
        {
          title: 'Leadership Competency Assessments',
          tagline: 'Develop current and future leaders',
          description: 'Enhance development of leaders aligned with strategic objectives.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/1b4c1b617_image.png',
          badge: 'LEADERSHIP',
          badgeColor: 'from-purple-400 to-purple-500',
          features: ['Identify leadership potential', 'Align with strategic goals', 'Foster executive development']
        },
        {
          title: 'Behavioral Analysis',
          tagline: 'Understand motivations',
          description: 'Analyze personality, motivations, and potential to optimize performance.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/e0f5b81e3_image.png',
          badge: 'BEHAVIORAL',
          badgeColor: 'from-green-400 to-green-500',
          features: ['Optimize team performance', 'Enhance job satisfaction', 'Understand intrinsic drivers']
        },
        {
          title: 'Assessment Centers',
          tagline: 'Real simulations',
          description: 'Multidimensional portfolio with real simulations and personalized reports.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/68234f001_image.png',
          badge: 'INTEGRATED',
          badgeColor: 'from-orange-400 to-orange-500',
          features: ['Real case simulations', 'Personalized reports', 'Multidimensional insights']
        }
      ],
      processTitle: 'Our Process',
      processSteps: [
        { step: '1', title: 'Strategic Diagnosis', desc: 'Identify needs in key hires, leadership development, and succession planning.' },
        { step: '2', title: 'Personalized Evaluation', desc: 'Implement evaluations designed for your organizational objectives.' },
        { step: '3', title: 'Action Plan', desc: 'Develop actionable strategies to enhance talent and guarantee results.' }
      ],
      
      benefitsTitle: 'Key Benefits by Use Case',
      benefitsSubtitle: 'How our assessments drive measurable results',
      talentSelectionTitle: 'In Talent Selection',
      talentSelectionBenefits: [
        'Reduce turnover: Identify potential risks before hiring',
        'Select the best talent: Quickly discard unqualified candidates',
        'Go beyond the resume: Explore strengths, weaknesses, risks, and values',
        'Discover analytical capacity: Learn how candidates solve problems and think strategically'
      ],
      talentDevelopmentTitle: 'In Talent Development',
      talentDevelopmentBenefits: [
        'Maximize time: Spend less time managing and more time creating',
        'Optimize talent: Drive individual development for sustainable long-term growth',
        'Increase efficiency: Streamline processes with clear, interpretable reports',
        'Unify objectives: Create tailored development plans aligned with company goals'
      ],
      
      whenToAssessTitle: 'When to Assess',
      whenToAssessText: 'Our assessments are designed for multiple critical talent decisions throughout the employee lifecycle:',
      whenToAssessItems: [
        'Hiring & Recruitment: Make better selection decisions',
        'Talent Development: Identify strengths and development areas',
        'Promotions: Ensure readiness for new responsibilities',
        'Career Planning & Succession: Build strong leadership pipelines',
        'Team Formation: Optimize team dynamics and collaboration'
      ],
      toolsTitle: 'Premium Assessment Tools',
      toolsSubtitle: 'Our Talent Development Division integrates cutting-edge technology with proven experience:',
      tools: [
        { title: 'Comprehensive Personality', desc: 'Understand motivation, values, and leadership potential.' },
        { title: 'Advanced Assessment Center', desc: 'Evaluate performance through simulations and 360° feedback.' },
        { title: 'Cognitive Competencies', desc: 'Measure analytical capacity, decision-making, and languages.' },
        { title: 'Preparation for Change', desc: 'Prepare your organization for successful transformations.' }
      ],
      alliancesTitle: 'Strategic Alliances with Global Leaders in Psychometric Assessment',
      platformTitle: 'Our Advanced Assessment Platform',
      platformSubtitle: 'Technology-powered solutions for comprehensive talent evaluation',
      platformFeatures: [
        { title: 'AI & Big Data', desc: 'Artificial Intelligence and Big Data analytics for predictive talent intelligence', icon: 'Brain' },
        { title: 'Robust Platform', desc: 'Complete personalized reports with online access and seamless integration', icon: 'Server' },
        { title: 'Gamification', desc: 'Real-world simulations to evaluate performance in authentic scenarios', icon: 'Gamepad2' },
        { title: 'Dynamic & Flexible', desc: '21 combinable competencies for different levels, available in multiple languages', icon: 'Sparkles' }
      ],
      quote: 'Exceptional talent is the foundation of every successful organization.',
      testimonialsTitle: 'What Our Clients Say',
      faqTitle: 'Frequently Asked Questions',
      formTitle: 'Request a Consultation',
      formSubtitle: "Tell us about your assessment needs and we'll create a customized solution.",
      preferToTalk: 'Prefer to Talk?',
      submitButton: 'Send Request',
      responseTime: 'We respond within 24 hours'
    },
    es: {
      heroTitle: 'Assessments de Talento',
      heroSubtitle: 'Potencia el talento estratégico de tu organización.',
      heroDescription: 'Evaluaciones validadas científicamente que revelan el potencial de tus equipos, optimizan decisiones estratégicas y maximizan el rendimiento.',
      getStarted: 'Agendar Consulta',
      stats: [
        { value: 75, suffix: '%', label: 'Empresas Fortune 500', sub: 'Utilizan evaluaciones Hogan que ofrecemos' },
        { value: 95, suffix: '%', label: 'Precisión Predictiva', sub: 'En selección y desarrollo de talento' },
        { value: 60, suffix: '+', label: 'Años de Experiencia', sub: 'Respaldando nuestras metodologías' }
      ],
      whyChooseTitle: 'Por Qué Elegirnos',
      whyChooseSubtitle: 'Seis décadas de excelencia entregando resultados medibles',
      whyChooseItems: [
        { icon: TrendingUp, title: 'Aumenta productividad en 22%+', desc: 'Insights basados en datos con IA y Big Data transforman potencial individual en éxito colectivo medible.' },
        { icon: Users, title: 'Fortalece liderazgo y sucesión', desc: 'Identifica y desarrolla líderes para futuros desafíos con evaluaciones validadas científicamente.' },
        { icon: Target, title: 'Optimiza precisión en decisiones', desc: 'Reduce errores de contratación en 50%+ con inteligencia estratégica para reclutamiento y selección.' },
        { icon: Shield, title: 'Reduce costos y rotación', desc: 'Disminuye costos de reemplazo en 30%+ y minimiza errores con analítica predictiva de talento.' },
        { 
          icon: null,
          title: 'Liderazgo Histórico', 
          desc: '60+ años pioneros en evaluaciones psicométricas en Latinoamérica con metodologías probadas.',
          stat: '60+ Años'
        },
        { 
          icon: null,
          title: 'Consultores Certificados', 
          desc: 'Equipo de expertos certificados en Hogan y evaluaciones entregando insights de clase mundial.',
          stat: 'Equipo Certificado'
        },
        { 
          icon: null,
          title: 'Retroalimentación Personalizada', 
          desc: 'Sesiones individuales de retroalimentación asegurando insights accionables y planes de desarrollo.',
          stat: 'Sesiones 1-a-1'
        },
        { 
          icon: null,
          title: 'Analítica con IA', 
          desc: 'Algoritmos avanzados integran Big Data para inteligencia predictiva de talento.',
          stat: 'IA + Big Data'
        }
      ],
      solutionsTitle: 'Nuestras Soluciones',
      solutions: [
        {
          title: 'Evaluaciones de Talento a Medida',
          tagline: 'Diseño personalizado para resultados precisos',
          description: 'Diseño adaptado a tus necesidades específicas para evaluaciones precisas y relevantes.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/66d68bc07_image.png',
          badge: 'A MEDIDA',
          badgeColor: 'from-blue-400 to-blue-500',
          features: ['Adaptado a necesidades organizacionales', 'Resultados precisos y relevantes', 'Alineación estratégica del talento']
        },
        {
          title: 'Evaluaciones de Competencias de Liderazgo',
          tagline: 'Desarrolla líderes actuales y futuros',
          description: 'Potenciamos desarrollo de líderes alineados con objetivos estratégicos.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/1b4c1b617_image.png',
          badge: 'LIDERAZGO',
          badgeColor: 'from-purple-400 to-purple-500',
          features: ['Identificar potencial de liderazgo', 'Alinear con objetivos estratégicos', 'Fomentar desarrollo ejecutivo']
        },
        {
          title: 'Análisis de Comportamiento',
          tagline: 'Comprende las motivaciones',
          description: 'Analizamos personalidad, motivaciones y potencial para optimizar rendimiento.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/e0f5b81e3_image.png',
          badge: 'CONDUCTUAL',
          badgeColor: 'from-green-400 to-green-500',
          features: ['Optimizar rendimiento del equipo', 'Mejorar satisfacción laboral', 'Comprender impulsores intrínsecos']
        },
        {
          title: 'Centro de Evaluación Integral',
          tagline: 'Simulaciones reales',
          description: 'Portafolio multidimensional con simulaciones reales y reportes personalizados.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/68234f001_image.png',
          badge: 'INTEGRADO',
          badgeColor: 'from-orange-400 to-orange-500',
          features: ['Simulaciones de casos reales', 'Informes personalizados', 'Insights multidimensionales']
        }
      ],
      processTitle: 'Nuestro Proceso',
      processSteps: [
        { step: '1', title: 'Diagnóstico Estratégico', desc: 'Identificamos necesidades en contrataciones clave, desarrollo y planificación de sucesión.' },
        { step: '2', title: 'Evaluación Personalizada', desc: 'Implementamos evaluaciones diseñadas específicamente para tus objetivos.' },
        { step: '3', title: 'Plan de Acción', desc: 'Desarrollamos estrategias accionables para potenciar talento y garantizar resultados.' }
      ],
      
      benefitsTitle: 'Beneficios Clave por Caso de Uso',
      benefitsSubtitle: 'Cómo nuestras evaluaciones generan resultados medibles',
      talentSelectionTitle: 'En Selección de Talento',
      talentSelectionBenefits: [
        'Reduce rotación: Identifica riesgos potenciales antes de contratar',
        'Selecciona el mejor talento: Descarta rápidamente candidatos no calificados',
        'Va más allá del CV: Explora fortalezas, debilidades, riesgos y valores',
        'Descubre capacidad analítica: Aprende cómo los candidatos resuelven problemas y piensan estratégicamente'
      ],
      talentDevelopmentTitle: 'En Desarrollo de Talento',
      talentDevelopmentBenefits: [
        'Maximiza el tiempo: Pasa menos tiempo administrando y más creando',
        'Optimiza talento: Impulsa desarrollo individual para crecimiento sostenible',
        'Incrementa eficiencia: Optimiza procesos con reportes claros e interpretables',
        'Unifica objetivos: Crea planes de desarrollo alineados con metas de la empresa'
      ],
      
      whenToAssessTitle: 'Cuándo Evaluar',
      whenToAssessText: 'Nuestras evaluaciones están diseñadas para múltiples decisiones críticas de talento durante el ciclo de vida del empleado:',
      whenToAssessItems: [
        'Contratación y Reclutamiento: Mejores decisiones de selección',
        'Desarrollo de Talento: Identifica fortalezas y áreas de desarrollo',
        'Promociones: Asegura preparación para nuevas responsabilidades',
        'Planificación de Carrera y Sucesión: Construye sólidos pipelines de liderazgo',
        'Formación de Equipos: Optimiza dinámicas de equipo y colaboración'
      ],
      toolsTitle: 'Herramientas de Evaluación Premium',
      toolsSubtitle: 'Nuestra División de Desarrollo de Talento integra tecnología de punta con experiencia comprobada:',
      tools: [
        { title: 'Evaluación Integral de Personalidad', desc: 'Comprende motivación, valores y potencial de liderazgo.' },
        { title: 'Assessment Center Avanzado', desc: 'Evalúa desempeño mediante simulaciones y feedback 360°.' },
        { title: 'Competencias Cognitivas', desc: 'Mide capacidad analítica, toma de decisiones e idiomas.' },
        { title: 'Preparación para el Cambio', desc: 'Prepara tu organización para transformaciones exitosas.' }
      ],
      alliancesTitle: 'Alianzas Estratégicas con Líderes Mundiales en Evaluación Psicométrica',
      platformTitle: 'Nuestra Plataforma Avanzada de Evaluación',
      platformSubtitle: 'Soluciones impulsadas por tecnología para evaluación integral de talento',
      platformFeatures: [
        { title: 'IA y Big Data', desc: 'Inteligencia Artificial y análisis de Big Data para inteligencia predictiva de talento', icon: 'Brain' },
        { title: 'Plataforma Robusta', desc: 'Reportes personalizados completos con acceso en línea e integración fluida', icon: 'Server' },
        { title: 'Gamificación', desc: 'Simulaciones de situaciones reales para evaluar desempeño en escenarios auténticos', icon: 'Gamepad2' },
        { title: 'Dinámica y Flexible', desc: '21 competencias combinables para distintos niveles, disponibles en varios idiomas', icon: 'Sparkles' }
      ],
      quote: 'El talento excepcional es la base de toda organización exitosa.',
      testimonialsTitle: 'Lo Que Dicen Nuestros Clientes',
      faqTitle: 'Preguntas Frecuentes',
      formTitle: 'Solicitar una Consulta',
      formSubtitle: 'Cuéntanos sobre tus necesidades y crearemos una solución personalizada.',
      preferToTalk: '¿Prefieres Hablar?',
      submitButton: 'Enviar Solicitud',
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
    <div className="min-h-screen bg-[#0A1628]">
      <Helmet>
        <title>{language === 'es' ? 'Shore - Evaluaciones de Talento' : 'Shore - Talent Assessment'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Evaluaciones de Talento' : 'Shore - Talent Assessment'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Evaluaciones de Talento' : 'Shore - Talent Assessment'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>

      <StickyCTABar scrollThreshold={600} />
      <WhatsAppFloatButton phoneNumber="15551234567" />

      {/* Hero Section */}
      <div className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <style>{`
          @keyframes kenBurnsSlow {
            0% { transform: scale(1.05) translate(0, 0); }
            50% { transform: scale(1.12) translate(-0.5%, -0.5%); }
            100% { transform: scale(1.05) translate(0, 0); }
          }
          @keyframes shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100vh) translateX(20px); opacity: 0; }
          }
        `}</style>
        <div 
          className="absolute inset-0 bg-cover"
          style={{ 
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/da200e117_image.png')`,
            backgroundPosition: 'center',
            animation: 'kenBurnsSlow 25s ease-in-out infinite',
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/50 via-[#0A1628]/35 to-[#0A1628]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/55 via-[#0A1628]/20 to-[#0A1628]/45" />
        <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 180px 70px rgba(10, 22, 40, 0.4)' }} />
        
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/20"
              style={{
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                left: `${Math.random() * 100}%`,
                bottom: `-10px`,
                animation: `float ${15 + Math.random() * 20}s linear infinite`,
                animationDelay: `${Math.random() * 15}s`
              }}
            />
          ))}
        </div>
        
        <div 
          className="absolute inset-0 opacity-20" 
          style={{ 
            background: 'linear-gradient(45deg, transparent 30%, rgba(59, 130, 246, 0.15) 50%, transparent 70%)', 
            backgroundSize: '200% 200%',
            animation: 'shimmer 8s ease-in-out infinite'
          }} 
        />
        
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 
            className="text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-8 leading-[1.1] tracking-[-0.02em]"
            style={{ 
              textShadow: '0 6px 80px rgba(0,0,0,0.9), 0 4px 40px rgba(0,0,0,0.7), 0 2px 15px rgba(0,0,0,0.5), 0 0 150px rgba(59,130,246,0.25)',
              fontFeatureSettings: '"kern" 1, "liga" 1'
            }}
          >
            {t.heroTitle.includes('(') ? (
              <>
                {t.heroTitle.split('(')[0].trim()}
                <span className="block text-3xl md:text-4xl lg:text-5xl text-white/70 font-light mt-2">
                  ({t.heroTitle.split('(')[1].replace(')', '').trim()})
                </span>
              </>
            ) : (
              t.heroTitle
            )}
          </h1>
          <p 
            className="text-lg md:text-xl text-white/90 mb-14 mt-2 max-w-2xl mx-auto leading-relaxed font-light"
            style={{ 
              textShadow: '0 4px 50px rgba(0,0,0,0.9), 0 2px 20px rgba(0,0,0,0.7), 0 1px 8px rgba(0,0,0,0.5)',
              letterSpacing: '0.025em'
            }}
          >
            {t.heroDescription}
          </p>
          <div className="flex justify-center">
            <Button 
              size="lg"
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-10 py-6 text-base tracking-wide shadow-2xl shadow-blue-500/30 transition-all duration-500 rounded-full hover:scale-[1.03] hover:shadow-blue-500/40"
              onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
            >
              {t.getStarted}
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-slate-100 via-slate-50 to-white relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2944&auto=format&fit=crop")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(100%)'
          }}
        />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-100/40 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {t.stats.map((stat, index) => (
              <div key={index} className="text-center group py-4">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2" style={{ color: '#F97316' }}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2500} />
                </div>
                <div className="text-blue-600 text-xs sm:text-sm font-medium tracking-wide uppercase px-2">
                  {stat.label}
                </div>
                <div className="text-gray-400 text-xs mt-1 px-2 hidden sm:block">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Unified Section */}
      <section className="py-24 bg-gradient-to-br from-white via-blue-50 to-blue-100/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t.whyChooseTitle}
            </h2>
            <p className="text-gray-600 text-lg">
              {t.whyChooseSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.whyChooseItems.map((item, index) => {
              const icons = [
                <svg key={index} className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>,
                <svg key={index} className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>,
                <svg key={index} className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>,
                <svg key={index} className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>,
                <svg key={index} className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>,
                <svg key={index} className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>,
                <svg key={index} className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>,
                <svg key={index} className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              ];

              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
                      {icons[index]}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-24 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t.solutionsTitle}
            </h2>
          </div>

          <div className="flex justify-center">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl">
              {t.solutions.map((solution, index) => (
                <Card 
                  key={index}
                  onClick={() => {
                    const routes = {
                      'Custom Talent Assessments': 'AssessmentCustomTalent',
                      'Evaluaciones de Talento a Medida': 'AssessmentCustomTalent',
                      'Leadership Competency Assessments': 'AssessmentLeadershipCompetency',
                      'Evaluaciones de Competencias de Liderazgo': 'AssessmentLeadershipCompetency',
                      'Behavioral Analysis': 'AssessmentBehavioral',
                      'Análisis de Comportamiento': 'AssessmentBehavioral',
                      'Assessment Centers': 'AssessmentCenters',
                      'Centro de Evaluación Integral': 'AssessmentCenters'
                    };
                    const route = routes[solution.title];
                    if (route) navigate(createPageUrl(route));
                  }}
                  className="group bg-[#0A1628] border border-white/10 rounded-2xl overflow-hidden hover:border-blue-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300 cursor-pointer flex flex-col"
                >
                  <div className="relative h-52 m-3 mb-0 overflow-hidden rounded-xl">
                    <img 
                      src={solution.image} 
                      alt={solution.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="p-5 pt-4 flex flex-col flex-grow">
                    <div className="mb-3">
                      <span className={`inline-block px-3 py-1 text-xs font-bold tracking-widest text-white bg-gradient-to-r ${solution.badgeColor} rounded-full shadow-lg`}>
                        {solution.badge}
                      </span>
                      <p className="text-gray-500 text-xs mt-1.5 italic">{solution.tagline}</p>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{solution.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">{solution.description}</p>

                    <ul className="space-y-2 mb-4">
                      {solution.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-300 text-sm">
                          <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center mr-2 flex-shrink-0">
                            <Check className="w-3 h-3 text-blue-400" />
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="flex justify-end mt-auto">
                      <button className="w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-600 group-hover:scale-110 flex items-center justify-center transition-all shadow-lg shadow-blue-500/30">
                        <ArrowUpRight className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t.benefitsTitle}
            </h2>
            <p className="text-gray-600 text-lg">
              {t.benefitsSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t.talentSelectionTitle}</h3>
              <div className="space-y-4">
                {t.talentSelectionBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 leading-relaxed">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 border border-green-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t.talentDevelopmentTitle}</h3>
              <div className="space-y-4">
                {t.talentDevelopmentBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 leading-relaxed">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* When to Assess Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            {t.whenToAssessTitle}
          </h2>
          <p className="text-lg text-gray-700 mb-12 text-center">
            {t.whenToAssessText}
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {t.whenToAssessItems.map((item, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10 hover:scale-[1.02] transition-all duration-300">
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-gray-700 font-medium pt-0.5">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50/40 via-white to-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t.processTitle}
            </h2>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/4 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-blue-500/50 via-teal-500/50 to-purple-500/50" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-4">
              {t.processSteps.map((step, index) => (
                <div 
                  key={index}
                  className="group flex flex-col items-center text-center cursor-pointer"
                >
                  <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-blue-100/40 ring-2 ring-blue-500/30 flex items-center justify-center mb-6 group-hover:ring-4 group-hover:ring-blue-500/50 group-hover:shadow-xl shadow-blue-500/50 transition-all duration-500">
                    <div className="relative z-10 w-16 h-16 md:w-20 md:h-20 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-500/40 transition-all duration-300">
                      <span className="text-3xl font-bold text-blue-500 group-hover:text-white transition-colors duration-300">{step.step}</span>
                    </div>
                    <div className="absolute inset-0 rounded-full bg-blue-500 opacity-0 group-hover:opacity-20 group-hover:animate-ping transition-opacity" style={{ animationDuration: '1.5s' }} />
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {step.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed max-w-[220px] group-hover:text-gray-500 transition-colors duration-300">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t.platformTitle}
            </h2>
            <p className="text-gray-600 text-lg">
              {t.platformSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.platformFeatures.map((feature, index) => {
              const icons = { Brain, Server, Gamepad2, Sparkles };
              const Icon = icons[feature.icon];
              return (
                <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 hover:scale-[1.03] hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integrated Assessment Platform & Strategic Partners */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {language === 'en' 
                ? 'Powered by world-leading assessment technologies and proven methodologies' 
                : 'Impulsado por tecnologías de evaluación líderes mundiales y metodologías comprobadas'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Hogan */}
            <div className="group bg-gradient-to-br from-slate-50 to-white border border-gray-200 rounded-xl p-5 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300">
              <div className="h-12 w-full flex items-center justify-center mb-3">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/310b5444c_image.png" 
                  alt="Hogan logo"
                  className="max-h-full max-w-[140px] object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2 text-center">
                {language === 'en' ? 'Hogan Assessment Suite' : 'Suite de Evaluaciones Hogan'}
              </h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed mb-3">
                {language === 'en' 
                  ? 'Comprehensive personality assessments trusted by 75% of Fortune 500 companies'
                  : 'Evaluaciones integrales de personalidad utilizadas por el 75% de empresas Fortune 500'}
              </p>
              <ul className="space-y-1.5 text-xs text-gray-600">
                <li className="flex items-start">
                  <Check className="w-3 h-3 text-blue-500 mr-1.5 mt-0.5 flex-shrink-0" />
                  <span><strong>HPS:</strong> {language === 'en' ? 'Bright-side personality' : 'Personalidad brillante'}</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-3 h-3 text-blue-500 mr-1.5 mt-0.5 flex-shrink-0" />
                  <span><strong>HDS:</strong> {language === 'en' ? 'Derailers & risk factors' : 'Descarriladores y riesgos'}</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-3 h-3 text-blue-500 mr-1.5 mt-0.5 flex-shrink-0" />
                  <span><strong>MVPI:</strong> {language === 'en' ? 'Core values & drivers' : 'Valores y motivadores'}</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-3 h-3 text-blue-500 mr-1.5 mt-0.5 flex-shrink-0" />
                  <span><strong>HBRI:</strong> {language === 'en' ? 'Reasoning & judgment' : 'Razonamiento y juicio'}</span>
                </li>
              </ul>
            </div>

            {/* Pinsight */}
            <div className="group bg-gradient-to-br from-slate-50 to-white border border-gray-200 rounded-xl p-5 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300">
              <div className="h-12 w-full flex items-center justify-center mb-3">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/1e3d4569b_image.png" 
                  alt="Pinsight logo"
                  className="max-h-full max-w-[140px] object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2 text-center">
                {language === 'en' ? 'Performance Assessment Center' : 'Centro de Evaluación de Desempeño'}
              </h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed">
                {language === 'en' 
                  ? 'Advanced assessment centers with real simulations and 360° feedback for comprehensive performance evaluation'
                  : 'Centros de evaluación avanzados con simulaciones reales y feedback 360° para evaluación integral de desempeño'}
              </p>
            </div>

            {/* Emmersion */}
            <div className="group bg-gradient-to-br from-slate-50 to-white border border-gray-200 rounded-xl p-5 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300">
              <div className="h-12 w-full flex items-center justify-center mb-3">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/23df062e3_image.png" 
                  alt="Emmersion logo"
                  className="max-h-full max-w-[240px] object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2 text-center">
                {language === 'en' ? 'Language Competencies' : 'Competencias e Idiomas'}
              </h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed">
                {language === 'en' 
                  ? 'Measure analytical capacity, decision-making abilities, and language proficiency across multiple competencies'
                  : 'Mide capacidad analítica, habilidades de toma de decisiones y competencia lingüística en múltiples áreas'}
              </p>
            </div>

            {/* ACRA */}
            <div className="group bg-gradient-to-br from-slate-50 to-white border border-gray-200 rounded-xl p-5 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300">
              <div className="h-12 w-full flex items-center justify-center mb-3">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/8b19f3b50_image.png" 
                  alt="ACRA logo"
                  className="max-h-full max-w-[140px] object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2 text-center">
                {language === 'en' ? 'Change Readiness Assessment' : 'Evaluación de Preparación para el Cambio'}
              </h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed">
                {language === 'en' 
                  ? 'Prepare your organization for successful transformations with comprehensive change readiness evaluation'
                  : 'Prepara tu organización para transformaciones exitosas con evaluación integral de preparación para el cambio'}
              </p>
            </div>

            {/* Raven's */}
            <div className="group bg-gradient-to-br from-slate-50 to-white border border-gray-200 rounded-xl p-5 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300">
              <div className="h-12 w-full flex items-center justify-center mb-3">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/3e3f27bc2_image.png" 
                  alt="Raven's logo"
                  className="max-h-full max-w-[240px] object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2 text-center">
                {language === 'en' ? 'Cognitive Abilities' : 'Habilidades Cognitivas'}
              </h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed">
                {language === 'en' 
                  ? 'Assess cognitive capabilities, problem-solving skills, and analytical reasoning for strategic decision-making'
                  : 'Evalúa capacidades cognitivas, habilidades de resolución de problemas y razonamiento analítico para toma de decisiones estratégicas'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2940&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
            {t.quote}
          </h2>
        </div>
      </section>



      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50/50 via-blue-50 to-slate-50">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            {t.faqTitle}
          </h2>

          <div className="space-y-4">
            {[
              {
                qEN: "What types of assessments do you offer?",
                qES: "¿Qué tipos de evaluaciones ofrecen?",
                aEN: "We offer personality, cognitive ability, leadership competencies, and customized assessment centers tailored to specific roles and organizational needs.",
                aES: "Ofrecemos evaluaciones de personalidad, capacidad cognitiva, competencias de liderazgo y centros de evaluación personalizados adaptados a roles específicos y necesidades organizacionales."
              },
              {
                qEN: "How are your assessments validated?",
                qES: "¿Cómo se validan sus evaluaciones?",
                aEN: "Our assessments are scientifically validated using psychometric principles and proven methodologies to ensure reliability and predictive accuracy.",
                aES: "Nuestras evaluaciones están validadas científicamente utilizando principios psicométricos y metodologías probadas para asegurar confiabilidad y precisión predictiva."
              },
              {
                qEN: "Can assessments be integrated into our existing HR systems?",
                qES: "¿Se pueden integrar las evaluaciones en nuestros sistemas de RRHH existentes?",
                aEN: "Yes, we work with organizations to integrate our assessment solutions seamlessly into their recruitment and talent development platforms.",
                aES: "Sí, trabajamos con las organizaciones para integrar nuestras soluciones de evaluación de manera fluida en sus plataformas de reclutamiento y desarrollo de talento."
              },
              {
                qEN: "How do you ensure data privacy?",
                qES: "¿Cómo garantizan la privacidad de los datos?",
                aEN: "We adhere to strict data privacy regulations and best practices, ensuring all assessment data is handled securely and confidentially.",
                aES: "Nos adherimos a estrictas regulaciones de privacidad de datos y mejores prácticas, asegurando que todos los datos de evaluación se manejen de forma segura y confidencial."
              }
            ].map((faq, index) => (
              <FaqItem 
                key={index}
                question={language === 'en' ? faq.qEN : faq.qES}
                answer={language === 'en' ? faq.aEN : faq.aES}
              />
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
                    className="bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    {language === 'en' ? 'Send another message' : 'Enviar otro mensaje'}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_subject" value="Assessment Form Submission" />
                  <input type="hidden" name="_cc" value="info@shore.com.mx" />
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Full Name' : 'Nombre Completo'}</label>
                      <Input 
                        name="full_name"
                        className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">Email</label>
                      <Input 
                        name="email"
                        type="email"
                        className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Company' : 'Empresa'}</label>
                      <Input 
                        name="company"
                        className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Phone' : 'Teléfono'}</label>
                      <Input 
                        name="phone"
                        type="tel"
                        className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Type of Assessment Needed' : 'Tipo de Evaluación Necesaria'}</label>
                    <select
                      name="assessment_type"
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">{language === 'en' ? 'Select type...' : 'Seleccionar tipo...'}</option>
                      <option value="personality">{language === 'en' ? 'Personality Assessment' : 'Evaluación de Personalidad'}</option>
                      <option value="cognitive">{language === 'en' ? 'Cognitive Assessment' : 'Evaluación Cognitiva'}</option>
                      <option value="leadership">{language === 'en' ? 'Leadership Competency Assessment' : 'Evaluación de Competencias de Liderazgo'}</option>
                      <option value="assessment-center">{language === 'en' ? 'Integrated Assessment Center' : 'Centro de Evaluación Integral'}</option>
                      <option value="custom">{language === 'en' ? 'Custom Talent Assessment' : 'Evaluación de Talento a Medida'}</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your needs' : 'Cuéntanos sobre tus necesidades'}</label>
                    <Textarea 
                      name="message"
                      className="bg-white border-gray-300 text-gray-900 min-h-[120px] focus:border-blue-500"
                    />
                  </div>

                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-6 text-lg"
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
                  alt="Team collaboration"
                  className="w-full h-[300px] object-contain"
                />
              </div>

              <div className="bg-[#0F1B2E] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">{t.preferToTalk}</h3>
                <div className="space-y-4">
                  <a href="tel:+525563267800" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-blue-400" />
                    </div>
                    <span>+52 (55) 6326 7800</span>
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