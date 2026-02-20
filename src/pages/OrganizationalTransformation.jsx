import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Building2, Network, RefreshCw, TrendingUp, CheckCircle, BarChart3, Users as UsersIcon, ChevronDown, Target, Award, Zap, ArrowUpRight, Star, Quote, Phone, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';
import { Helmet } from 'react-helmet-async';

// FAQ Accordion Item Component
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

// Expandable Card Component
function ExpandableCard({ icon: Icon, title, description, index }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden hover:shadow-lg transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0">
            <Icon className="w-6 h-6 text-violet-600" />
          </div>
          <span className="font-bold text-gray-900 text-lg">{title}</span>
        </div>
        <ChevronDown className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <p className="px-6 pb-6 text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default function OrganizationalTransformation() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const metaDescription = language === 'es'
    ? 'Shore: Transformación organizacional con resultados medibles. Reduce tiempos 30%, errores 20%. +100 empresas transformadas. ROI comprobado. 65+ años.'
    : 'Shore: Organizational transformation with measurable results. Reduce time 30%, errors 20%. +100 companies transformed. Proven ROI. 65+ years.';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      heroTitle: 'Business & Organizational Transformation',
      heroSubtitle: 'Unlock agility, innovation, and sustainable growth through strategic, measurable transformation.',
      heroDescription: 'Navigate complex challenges with our integrated approach to strategy, talent, and change management. We empower your business to thrive in dynamic markets.',
      title: 'Organizational Transformation',
      subtitle: 'Align org design, culture, and talent through change and M&A.',
      backButton: 'Back to Home',
      servicesTitle: 'Transformation Services',
      contactCTA: 'Schedule a Consultation',
      getStarted: 'Schedule Consultation',
      bannerAlt: 'Organizational transformation and change management',
      approachTitle: 'Our Approach',
      approachDescription: 'We partner with organizations to design and implement transformation strategies that deliver measurable results. Our integrated approach combines strategic planning, organizational design, talent optimization, and change management to ensure sustainable success.',
      whyChooseTitle: 'Why Choose Shore Group for Transformation',
      testimonialsTitle: 'What Our Clients Say',
      faqTitle: 'Frequently Asked Questions',
      formTitle: 'Request a Consultation',
      formSubtitle: "Tell us about your transformation needs and we'll create a customized solution.",
      preferToTalk: 'Prefer to Talk?',
      submitButton: 'Send Request',
      responseTime: 'We respond within 24 hours',
      whyChooseTransformation: [
        {
          icon: Target,
          title: 'Strategic Alignment',
          description: 'Align organizational structure with business strategy for sustainable competitive advantage'
        },
        {
          icon: Award,
          title: 'Proven Methodology',
          description: '65+ years of transformation experience with frameworks used by Fortune 500 companies'
        },
        {
          icon: BarChart3,
          title: 'Measured Results',
          description: 'Data-driven approach with clear KPIs and ROI measurement at every stage'
        },
        {
          icon: UsersIcon,
          title: 'Change Adoption',
          description: 'Comprehensive change management ensures stakeholder buy-in and smooth transitions'
        },
        {
          icon: CheckCircle,
          title: 'End-to-End Support',
          description: 'From strategy to execution, we partner with you through the entire transformation journey'
        }
      ],
      transformationSolutions: [
        {
          title: 'Organization Design & Restructuring',
          tagline: 'Strategic structure for agility',
          description: 'Redesign your organizational structure to align with strategic priorities and market demands.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/0267d7338_image.png',
          badge: 'STRATEGIC',
          badgeColor: 'from-orange-400 to-orange-500',
          guarantees: ['Agile operating model design', 'Role clarity & accountability', '30-day implementation roadmap'],
          features: ['Spans & layers optimization', 'Governance model design', 'Decision rights framework']
        },
        {
          title: 'M&A Integration Services',
          tagline: 'Preserve deal value through people',
          description: 'Integrate organizations seamlessly while retaining top talent and realizing synergies.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/011b9ac63_image.png',
          badge: 'INTEGRATION',
          badgeColor: 'from-green-400 to-green-500',
          guarantees: ['Day 1 readiness planning', 'Cultural integration strategy', 'Key talent retention program'],
          features: ['Synergy realization tracking', 'Unified culture design', 'Integration governance']
        },
        {
          title: 'Change Management',
          tagline: 'Drive adoption at scale',
          description: 'Ensure successful change adoption with stakeholder engagement and comprehensive communication.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/e8828de2e_image.png',
          badge: 'ADOPTION',
          badgeColor: 'from-blue-400 to-blue-500',
          guarantees: ['Stakeholder mapping & engagement', 'Communication cascade plan', 'Change champion network'],
          features: ['Impact assessments', 'Training & enablement', 'Adoption metrics tracking']
        },
        {
          title: 'Culture Transformation',
          tagline: 'Build winning cultures',
          description: 'Shape organizational culture that drives performance, innovation, and employee engagement.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/7d96f7a5b_image.png',
          badge: 'CULTURE',
          badgeColor: 'from-purple-400 to-purple-500',
          guarantees: ['Culture assessment & diagnosis', 'Values & behaviors definition', 'Leader alignment workshops'],
          features: ['Culture change initiatives', 'Recognition program design', 'Culture pulse measurement']
        },
        {
          title: 'Family Business Succession',
          tagline: 'Seamless generational transitions',
          description: 'Navigate family business transitions while preserving values and ensuring leadership continuity.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/4f5bc8d41_image.png',
          badge: 'SUCCESSION',
          badgeColor: 'from-teal-400 to-teal-500',
          guarantees: ['Succession planning & diagnosis', 'Competency assessment & evaluation', 'Individual coaching & leadership development'],
          features: ['Professional interest & goal analysis', 'Family governance model design', 'Transition process objectives & priorities']
        },
        {
          title: 'Growth Strategy',
          tagline: 'Scale for market expansion',
          description: 'Accelerate growth through strategic market analysis and optimized operational processes.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/57eae4053_image.png',
          badge: 'GROWTH',
          badgeColor: 'from-yellow-400 to-amber-500',
          guarantees: ['Market opportunity analysis', 'Expansion plan development', 'Competitive advantage identification'],
          features: ['Operational process optimization', 'Growth initiative implementation', 'Performance tracking & measurement']
        },
        {
          title: 'Institutionalization & Governance',
          tagline: 'Professionalize management structure',
          description: 'Transform informal practices into professional governance frameworks for sustainable growth.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/562ba23e7_image.png',
          badge: 'GOVERNANCE',
          badgeColor: 'from-red-500 to-red-600',
          guarantees: ['Corporate governance development', 'Best practices implementation', 'Management professionalization'],
          features: ['Organizational structure design', 'Policy & procedure establishment', 'Board effectiveness optimization']
        },
        {
          title: 'Organizational Divisions & Operational Excellence',
          tagline: 'Optimize operations and structure',
          description: 'Drive efficiency through strategic division design and operational excellence initiatives.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/3838343bf_image.png',
          badge: 'DIVISIONS',
          badgeColor: 'from-slate-500 to-slate-600',
          guarantees: ['Operational efficiency analysis', 'Organizational structure optimization', 'Key process redesign'],
          features: ['KPI implementation & tracking', 'Continuous improvement plans', 'Performance measurement systems']
        }
      ],
      services: [
        {
          icon: Building2,
          title: 'Organization Design',
          description: 'Optimize structure, roles, and governance to drive strategic objectives and agility.'
        },
        {
          icon: Network,
          title: 'M&A Integration',
          description: 'Seamless cultural and operational integration to realize deal value and retain key talent.'
        },
        {
          icon: RefreshCw,
          title: 'Change Management',
          description: 'Navigate transformation with stakeholder engagement, communication, and adoption strategies.'
        },
        {
          icon: TrendingUp,
          title: 'Culture Transformation',
          description: 'Shape organizational culture to support new ways of working and business priorities.'
        }
      ]
    },
    es: {
      heroTitle: 'Transformación Empresarial y Organizacional',
      heroSubtitle: 'Desbloquea agilidad, innovación y crecimiento sostenible a través de la transformación estratégica y medible.',
      heroDescription: 'Supera desafíos complejos con nuestro enfoque integrado de estrategia, talento y gestión del cambio. Impulsamos tu negocio para prosperar en mercados dinámicos.',
      title: 'Transformación Organizacional',
      subtitle: 'Alineamos diseño organizacional, cultura y talento durante el cambio y el M&A.',
      backButton: 'Volver al Inicio',
      servicesTitle: 'Servicios de Transformación',
      contactCTA: 'Agendar una Consultoría',
      getStarted: 'Agendar Consulta',
      bannerAlt: 'Transformación organizacional y gestión del cambio',
      approachTitle: 'Nuestro Enfoque',
      approachDescription: 'Nos asociamos con organizaciones para diseñar e implementar estrategias de transformación que generen resultados medibles. Nuestro enfoque integrado combina planeación estratégica, diseño organizacional, optimización de talento y gestión del cambio para garantizar el éxito sostenible.',
      whyChooseTitle: 'Por Qué Elegirnos',
      testimonialsTitle: 'Lo Que Dicen Nuestros Clientes',
      faqTitle: 'Preguntas Frecuentes',
      formTitle: 'Solicitar una Consulta',
      formSubtitle: 'Cuéntanos sobre tus necesidades de transformación y crearemos una solución personalizada.',
      preferToTalk: '¿Prefieres Hablar?',
      submitButton: 'Enviar Solicitud',
      responseTime: 'Respondemos en 24 horas',
      whyChooseTransformation: [
        {
          icon: Target,
          title: 'Alineación Estratégica',
          description: 'Alineamos la estructura organizacional con la estrategia del negocio para ventaja competitiva sostenible'
        },
        {
          icon: Award,
          title: 'Metodología Comprobada',
          description: '65+ años de experiencia en transformación con marcos utilizados por empresas Fortune 500'
        },
        {
          icon: BarChart3,
          title: 'Resultados Medibles',
          description: 'Enfoque basado en datos con KPIs claros y medición de ROI en cada etapa'
        },
        {
          icon: UsersIcon,
          title: 'Adopción del Cambio',
          description: 'Gestión integral del cambio garantiza el compromiso de stakeholders y transiciones fluidas'
        },
        {
          icon: CheckCircle,
          title: 'Apoyo Integral',
          description: 'Desde la estrategia hasta la ejecución, nos asociamos contigo durante todo el viaje de transformación'
        }
      ],
      services: [
        {
          icon: Building2,
          title: 'Diseño Organizacional',
          description: 'Optimiza estructura, roles y gobierno para impulsar objetivos estratégicos y agilidad.'
        },
        {
          icon: Network,
          title: 'Integración de M&A',
          description: 'Integración cultural y operativa sin fisuras para realizar el valor del acuerdo y retener talento clave.'
        },
        {
          icon: RefreshCw,
          title: 'Gestión del Cambio',
          description: 'Navega la transformación con compromiso de stakeholders, comunicación y estrategias de adopción.'
        },
        {
          icon: TrendingUp,
          title: 'Transformación Cultural',
          description: 'Forma la cultura organizacional para apoyar nuevas formas de trabajar y prioridades del negocio.'
        }
      ],
      transformationSolutions: [
        {
          title: 'Diseño y Reestructuración Organizacional',
          tagline: 'Estructura estratégica para la agilidad',
          description: 'Rediseña tu estructura organizacional para alinearla con prioridades estratégicas y demandas del mercado.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/0267d7338_image.png',
          badge: 'ESTRATÉGICO',
          badgeColor: 'from-orange-400 to-orange-500',
          guarantees: ['Diseño de modelo operativo ágil', 'Claridad de roles y responsabilidad', 'Hoja de ruta de 30 días'],
          features: ['Optimización de niveles y alcances', 'Diseño de modelo de gobierno', 'Marco de derechos de decisión']
        },
        {
          title: 'Servicios de Integración M&A',
          tagline: 'Preserva el valor del acuerdo a través de la gente',
          description: 'Integra organizaciones sin problemas mientras retienes talento clave y realizas sinergias.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/011b9ac63_image.png',
          badge: 'INTEGRACIÓN',
          badgeColor: 'from-green-400 to-green-500',
          guarantees: ['Planificación para el Día 1', 'Estrategia de integración cultural', 'Programa de retención de talento clave'],
          features: ['Seguimiento de realización de sinergias', 'Diseño de cultura unificada', 'Gobierno de integración']
        },
        {
          title: 'Gestión del Cambio',
          tagline: 'Impulsa la adopción a escala',
          description: 'Asegura una adopción exitosa del cambio con compromiso de stakeholders y comunicación integral.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/e8828de2e_image.png',
          badge: 'ADOPCIÓN',
          badgeColor: 'from-blue-400 to-blue-500',
          guarantees: ['Mapeo y compromiso de stakeholders', 'Plan de comunicación en cascada', 'Red de campeones del cambio'],
          features: ['Evaluaciones de impacto', 'Capacitación y habilitación', 'Seguimiento de métricas de adopción']
        },
        {
          title: 'Transformación Cultural',
          tagline: 'Construye culturas ganadoras',
          description: 'Da forma a la cultura organizacional que impulsa el desempeño, la innovación y el compromiso de los empleados.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/7d96f7a5b_image.png',
          badge: 'CULTURA',
          badgeColor: 'from-purple-400 to-purple-500',
          guarantees: ['Evaluación y diagnóstico cultural', 'Definición de valores y comportamientos', 'Talleres de alineación de líderes'],
          features: ['Iniciativas de cambio cultural', 'Diseño de programa de reconocimiento', 'Medición del pulso cultural']
        },
        {
          title: 'Sucesión en Negocios Familiares',
          tagline: 'Transiciones generacionales sin contratiempos',
          description: 'Navega transiciones de negocios familiares preservando valores y asegurando continuidad de liderazgo.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/4f5bc8d41_image.png',
          badge: 'SUCESIÓN',
          badgeColor: 'from-teal-400 to-teal-500',
          guarantees: ['Planificación y diagnóstico de sucesión', 'Evaluación de competencias', 'Coaching individual y desarrollo de liderazgo'],
          features: ['Análisis de intereses y objetivos profesionales', 'Diseño de modelo de gobierno familiar', 'Objetivos y prioridades del proceso de transición']
        },
        {
          title: 'Estrategia de Crecimiento',
          tagline: 'Escala para expansión de mercado',
          description: 'Acelera el crecimiento mediante análisis estratégico de mercado y procesos operativos optimizados.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/57eae4053_image.png',
          badge: 'CRECIMIENTO',
          badgeColor: 'from-yellow-400 to-amber-500',
          guarantees: ['Análisis de oportunidades de mercado', 'Desarrollo de plan de expansión', 'Identificación de ventaja competitiva'],
          features: ['Optimización de procesos operativos', 'Implementación de iniciativas de crecimiento', 'Seguimiento y medición de desempeño']
        },
        {
          title: 'Institucionalización y Gobierno Corporativo',
          tagline: 'Profesionaliza estructura de gestión',
          description: 'Transforma prácticas informales en marcos de gobierno profesionales para crecimiento sostenible.',
          image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=2940&auto=format&fit=crop',
          badge: 'GOBIERNO',
          badgeColor: 'from-red-500 to-red-600',
          guarantees: ['Desarrollo de gobierno corporativo', 'Implementación de mejores prácticas', 'Profesionalización de gestión'],
          features: ['Diseño de estructura organizacional', 'Establecimiento de políticas y procedimientos', 'Optimización de efectividad del consejo']
        },
        {
          title: 'Divisiones Organizacionales y Excelencia Operativa',
          tagline: 'Optimiza operaciones y estructura',
          description: 'Impulsa eficiencia mediante diseño estratégico de divisiones e iniciativas de excelencia operativa.',
          image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2940&auto=format&fit=crop',
          badge: 'DIVISIONES',
          badgeColor: 'from-slate-500 to-slate-600',
          guarantees: ['Análisis de eficiencia operativa', 'Optimización de estructura organizacional', 'Rediseño de procesos clave'],
          features: ['Implementación y seguimiento de KPIs', 'Planes de mejora continua', 'Sistemas de medición de desempeño']
        }
      ]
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
        <title>{language === 'es' ? 'Shore - Transformación Organizacional' : 'Shore - Organizational Transformation'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Transformación Organizacional' : 'Shore - Organizational Transformation'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Transformación Organizacional' : 'Shore - Organizational Transformation'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/0ae1f2393_2jrSBgPS5oIeT9zo89aCg.png')`,
            filter: 'blur(1.5px)'
          }}
        />

        {/* Enhanced Dark Overlay with Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/75 via-[#0A1628]/85 to-[#0A1628]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/70 via-transparent to-[#0A1628]/70" />

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl">
          <h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-2"
            style={{ 
              textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.6), 0 0 40px rgba(59,130,246,0.3)',
              letterSpacing: '-0.02em'
            }}
          >
            {t.heroTitle}
          </h1>
          <p 
            className="text-base sm:text-lg md:text-xl text-white mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-2 font-medium"
            style={{ 
              textShadow: '0 2px 15px rgba(0,0,0,0.7), 0 1px 5px rgba(0,0,0,0.5)'
            }}
          >
            {t.heroSubtitle}
          </p>
          <Button
            size="lg"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base rounded-full min-h-[48px] w-full sm:w-auto max-w-xs shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300"
            onClick={() => navigate(createPageUrl('Home') + '#contact')}
          >
            {t.getStarted}
          </Button>
        </div>
        </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-slate-100 via-slate-50 to-white relative overflow-hidden">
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-100/40 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-50/50 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              { 
                value: '+100', 
                labelEN: 'Transformed Companies', 
                labelES: 'Empresas Transformadas',
                subEN: 'Leading organizations',
                subES: 'Organizaciones líderes'
              },
              { 
                value: '50+', 
                labelEN: 'Successful Projects', 
                labelES: 'Proyectos Exitosos',
                subEN: 'Integral transformation in leading companies',
                subES: 'Transformación integral en empresas líderes'
              },
              { 
                value: '30%', 
                labelEN: 'Time Reduction', 
                labelES: 'Reducción de Tiempos',
                subEN: 'In strategic key processes',
                subES: 'En procesos estratégicos clave'
              }
            ].map((stat, index) => (
              <div key={index} className="text-center group py-4">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2" style={{ color: '#F97316' }}>
                  {stat.value}
                </div>
                <div className="text-violet-600 text-xs sm:text-sm font-medium tracking-wide uppercase px-2">
                  {language === 'en' ? stat.labelEN : stat.labelES}
                </div>
                <div className="text-gray-400 text-xs mt-1 px-2 hidden sm:block">
                  {language === 'en' ? stat.subEN : stat.subES}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Transformation Services - Light Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-[#F8F9FA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 text-center mb-8 sm:mb-12 md:mb-16 px-4">
            {language === 'en' ? 'Why Choose Our Transformation Services' : 'Por Qué Elegir Nuestros Servicios de Transformación'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-6 lg:gap-8">
            {t.whyChooseTransformation.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center p-4">
                  <div className="w-14 sm:w-16 h-14 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-2xl bg-blue-100 flex items-center justify-center">
                    <Icon className="w-7 sm:w-8 h-7 sm:h-8 text-blue-600" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 px-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed px-2 hidden sm:block">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transformation Solutions - Image-Based Cards with Dark Background */}
      <section className="py-12 sm:py-16 md:py-24 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 px-4">
              {language === 'en' ? 'Transformation Solutions for Every Need' : 'Soluciones de Transformación para Cada Necesidad'}
            </h2>
            <p className="text-gray-400 text-sm sm:text-base md:text-lg px-4">
              {language === 'en' 
                ? 'Comprehensive transformation services tailored to your organizational challenges'
                : 'Servicios de transformación integrales adaptados a tus desafíos organizacionales'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {t.transformationSolutions.map((solution, index) => (
              <div 
                key={index}
                className="group bg-[#0F1B2E] border border-white/10 rounded-xl overflow-hidden hover:border-blue-400/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={solution.image} 
                    alt={solution.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-grow p-5">
                    {/* Badge & Title */}
                    <div className="mb-4">
                      <span className={`inline-block px-2.5 py-0.5 text-xs font-bold tracking-wider text-white bg-gradient-to-r ${solution.badgeColor} rounded-full mb-2`}>
                        {solution.badge}
                      </span>
                      <p className="text-gray-500 text-xs mb-1.5 italic">{solution.tagline}</p>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                        {solution.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{solution.description}</p>
                    </div>

                    {/* Guarantees - Gold Stars */}
                    <div className="mb-4 p-3 rounded-lg bg-gradient-to-r from-amber-500/10 to-amber-600/5 border border-amber-500/20">
                      <ul className="space-y-1.5">
                        {solution.guarantees.map((guarantee, idx) => (
                          <li key={idx} className="flex items-start text-amber-300 text-xs font-medium">
                            <Star className="w-3.5 h-3.5 mr-1.5 flex-shrink-0 text-amber-400 fill-amber-400 mt-0.5" />
                            <span>{guarantee}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Features - Blue Checkmarks */}
                    <div className="flex-grow">
                      <ul className="space-y-1.5">
                        {solution.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-gray-300 text-xs">
                            <div className="w-4 h-4 rounded-full bg-blue-500/20 flex items-center justify-center mr-1.5 flex-shrink-0 mt-0.5">
                              <CheckCircle className="w-2.5 h-2.5 text-blue-400" />
                            </div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Arrow Button */}
                    <div className="flex justify-end mt-4">
                      <button className="w-8 h-8 rounded-full bg-blue-500 hover:bg-blue-600 group-hover:scale-110 flex items-center justify-center transition-all shadow-lg shadow-blue-500/30">
                        <ArrowUpRight className="w-4 h-4 text-white" />
                      </button>
                    </div>
                    </div>
                    </div>
                    ))}
                    </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {t.approachTitle}
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            {t.approachDescription}
          </p>
        </div>
      </section>



      {/* FAQ Section */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            {t.faqTitle}
          </h2>

          <div className="space-y-4">
            {[
              {
                qEN: "How long does a transformation project take?",
                qES: "¿Cuánto dura un proyecto de transformación?",
                aEN: "Project duration varies by scope and complexity, typically ranging from 3-18 months. We provide detailed timelines during the consultation phase.",
                aES: "La duración varía según el alcance y complejidad, típicamente de 3-18 meses. Proporcionamos cronogramas detallados durante la fase de consulta."
              },
              {
                qEN: "What industries do you serve?",
                qES: "¿Qué industrias atienden?",
                aEN: "We serve organizations across all sectors including manufacturing, technology, financial services, healthcare, and consumer goods.",
                aES: "Atendemos organizaciones en todos los sectores incluyendo manufactura, tecnología, servicios financieros, salud y bienes de consumo."
              },
              {
                qEN: "How do you measure success?",
                qES: "¿Cómo miden el éxito?",
                aEN: "We establish clear KPIs at project start, including efficiency metrics, employee engagement scores, and business performance indicators.",
                aES: "Establecemos KPIs claros al inicio, incluyendo métricas de eficiencia, puntajes de compromiso de empleados e indicadores de desempeño del negocio."
              },
              {
                qEN: "Do you offer bilingual services?",
                qES: "¿Ofrecen servicios bilingües?",
                aEN: "Yes, all our transformation services are available in English and Spanish with bilingual consultants.",
                aES: "Sí, todos nuestros servicios de transformación están disponibles en inglés y español con consultores bilingües."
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

      {/* Contact Form Section */}
      <section id="contact-form" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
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
                  <input type="hidden" name="_subject" value="Organizational Transformation Form Submission" />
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
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Type of Transformation Needed' : 'Tipo de Transformación Necesaria'}</label>
                    <select
                      name="transformation_type"
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">{language === 'en' ? 'Select type...' : 'Seleccionar tipo...'}</option>
                      <option value="org-design">{language === 'en' ? 'Organization Design & Restructuring' : 'Diseño y Reestructuración Organizacional'}</option>
                      <option value="ma-integration">{language === 'en' ? 'M&A Integration' : 'Integración M&A'}</option>
                      <option value="change-management">{language === 'en' ? 'Change Management' : 'Gestión del Cambio'}</option>
                      <option value="culture">{language === 'en' ? 'Culture Transformation' : 'Transformación Cultural'}</option>
                      <option value="succession">{language === 'en' ? 'Family Business Succession' : 'Sucesión en Negocios Familiares'}</option>
                      <option value="growth">{language === 'en' ? 'Growth Strategy' : 'Estrategia de Crecimiento'}</option>
                      <option value="governance">{language === 'en' ? 'Institutionalization & Governance' : 'Institucionalización y Gobierno'}</option>
                      <option value="operational">{language === 'en' ? 'Operational Excellence' : 'Excelencia Operativa'}</option>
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

            {/* Right Side - Image and Contact Info */}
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

      {/* Final CTA Section */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Button
            size="lg"
            className="bg-violet-500 hover:bg-violet-600 text-white font-semibold px-8 py-6 text-lg shadow-xl shadow-violet-500/20 rounded-full"
            onClick={() => navigate(createPageUrl('Home') + '#contact')}
          >
            {t.contactCTA}
          </Button>
        </div>
      </section>
    </div>
  );
}