import React from 'react';
import SolutionTemplate from '../components/templates/SolutionTemplate';
import { getSolutionById } from '../components/utils/solutions';
import { useLanguage } from '../components/LanguageContext';
import { Helmet } from 'react-helmet-async';

export default function AcquisitionSearch() {
  const { language } = useLanguage();
  
  const metaDescription = language === 'es'
    ? 'Shore: Adquisición de talento estratégica. Contratación 3x más rápida, reduce costos 40%. 95% retención. Profesionales y ejecutivos. 60+ años.'
    : 'Shore: Strategic talent acquisition. 3x faster hiring, reduce costs 40%. 95% retention. Professional and executive roles. 60+ years.';
  
  const solutionData = getSolutionById('acquisition-search');

  const products = [
    {
      name: { 
        en: 'Executive Search', 
        es: 'Búsqueda Ejecutiva' 
      },
      description: { 
        en: 'Find transformational C-suite and senior leadership talent through our rigorous 9-step methodology and global network.',
        es: 'Encuentra talento transformacional de C-suite y liderazgo senior a través de nuestra rigurosa metodología de 9 pasos y red global.'
      },
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/6bb2596ca_image.png',
      features: [
        { en: 'C-suite & board positions', es: 'Posiciones C-suite y consejo' },
        { en: 'Global network reach', es: 'Alcance de red global' },
        { en: '95%+ placement success', es: '95%+ éxito de colocación' }
      ],
      route: 'ExecutiveSearch'
    },
    {
      name: { 
        en: 'Professional Recruitment', 
        es: 'Reclutamiento Profesional' 
      },
      description: { 
        en: 'Strategic recruitment for middle management, managers, and specialized professionals across all functions.',
        es: 'Reclutamiento estratégico para mandos medios, gerentes y profesionales especializados en todas las funcionalidades.'
      },
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/91d8995dd_image.png',
      features: [
        { en: 'Managers & supervisors', es: 'Gerentes y supervisores' },
        { en: 'Specialized professionals', es: 'Profesionales especializados' },
        { en: '4-week delivery', es: 'Entrega en 4 semanas' }
      ],
      route: 'AcquisitionProfessional'
    },
    {
      name: { 
        en: 'Talent Mapping', 
        es: 'Mapeo de Talento' 
      },
      description: { 
        en: 'Proactive talent identification for key positions, ensuring leadership continuity and succession planning.',
        es: 'Identificación proactiva de talento para posiciones clave, asegurando continuidad de liderazgo y planificación de sucesión.'
      },
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/1f4695fe2_image.png',
      features: [
        { en: 'Market intelligence', es: 'Inteligencia de mercado' },
        { en: 'Succession planning', es: 'Planificación de sucesión' },
        { en: 'Ongoing talent pipeline', es: 'Pipeline continuo de talento' }
      ],
      route: 'AcquisitionTalentMapping'
    },
    {
      name: { 
        en: 'Mass Recruitment & RPO', 
        es: 'Reclutamiento Masivo y RPO' 
      },
      description: { 
        en: 'Large-scale recruitment solutions for operational roles with proven methodology for high-volume hiring.',
        es: 'Soluciones de reclutamiento a gran escala para roles operativos con metodología probada para contratación de alto volumen.'
      },
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/bfbbc229c_image.png',
      features: [
        { en: 'High-volume recruitment', es: 'Reclutamiento de alto volumen' },
        { en: 'Multi-location coverage', es: 'Cobertura multi-ubicación' },
        { en: 'Proven track record 4,000+ hires', es: 'Historial comprobado 4,000+ contrataciones' }
      ],
      route: 'AcquisitionMassRPO'
    },
    {
      name: { 
        en: 'Interim Management', 
        es: 'Gestión Interina' 
      },
      description: { 
        en: 'Experienced executives available immediately to lead critical initiatives, cover transitions, or drive transformations.',
        es: 'Ejecutivos experimentados disponibles inmediatamente para liderar iniciativas críticas, cubrir transiciones o impulsar transformaciones.'
      },
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/7fd4dac14_image.png',
      features: [
        { en: 'Immediate availability', es: 'Disponibilidad inmediata' },
        { en: 'Crisis & transformation leadership', es: 'Liderazgo en crisis y transformación' },
        { en: 'Flexible engagement models', es: 'Modelos de compromiso flexibles' }
      ],
      route: 'AcquisitionInterim'
    }
  ];

  const overrides = {
    breadcrumbs: null,
    hero: {
      fullBleed: true,
      title: { en: 'Talent Acquisition', es: 'Adquisición de Talento' },
      subtitle: { en: 'STRATEGIC TALENT SOLUTIONS FOR EVERY LEVEL', es: 'SOLUCIONES ESTRATÉGICAS DE TALENTO PARA TODOS LOS NIVELES' },
      description: { en: 'Exceptional talent is the foundation of every successful organization', es: 'El talento excepcional es la base de toda organización exitosa' },
      ctaPrimary: { en: 'Start a Conversation', es: 'Agenda una Consulta' },
      ctaSecondary: null,
      backgroundImages: [
        'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2940&auto=format&fit=crop'
      ],
      overlayStyles: [
        { type: 'gradient', value: 'linear-gradient(to bottom, rgba(10, 22, 40, 0.50), rgba(10, 22, 40, 0.30), rgba(10, 22, 40, 0.80))' },
        { type: 'gradient', value: 'linear-gradient(to right, rgba(10, 22, 40, 0.40), transparent, rgba(10, 22, 40, 0.40))' }
      ]
    },
    proofStats: [
      {
        value: { en: '40%', es: '40%' },
        label: { en: 'Cost Reduction', es: 'Reducción de Costos' },
        sublabel: { en: 'In recruitment expenses', es: 'En gastos de reclutamiento' }
      },
      {
        value: { en: '3x', es: '3x' },
        label: { en: 'Faster Hiring', es: 'Contratación Más Rápida' },
        sublabel: { en: 'Accelerated recruitment process', es: 'Proceso de reclutamiento acelerado' }
      },
      {
        value: { en: '95%', es: '95%' },
        label: { en: 'Retention Rate', es: 'Tasa de Retención' },
        sublabel: { en: 'Long-term placement success', es: 'Éxito de colocación a largo plazo' }
      },
      {
        value: { en: '60+', es: '60+' },
        label: { en: 'Years Experience', es: 'Años de Experiencia' },
        sublabel: { en: 'Industry expertise', es: 'Expertise en la industria' }
      }
    ],
    productsHeading: {
      title: { en: 'Our Acquisition Solutions', es: 'Nuestras Soluciones de Adquisición' },
      subtitle: { en: 'Comprehensive recruitment services for every organizational level', es: 'Servicios integrales de reclutamiento para todos los niveles organizacionales' }
    },
    overview: {
      title: { en: 'Our Talent Acquisition Solutions', es: 'Nuestras Soluciones de Adquisición de Talento' },
      description: {
        en: 'Comprehensive search and recruitment services tailored to your business needs, from C-suite executives to specialized professionals.',
        es: 'Servicios integrales de búsqueda y reclutamiento adaptados a las necesidades de tu negocio, desde ejecutivos C-suite hasta profesionales especializados.'
      }
    },
    benefits: {
      title: { en: 'Why Choose Our Acquisition & Search Solutions', es: 'Por Qué Elegir Nuestras Soluciones de Adquisición y Búsqueda' },
      items: solutionData?.benefits?.map(benefit => ({
        icon: benefit.iconKey,
        label: benefit.label
      })) || []
    },
    finalCTA: {
      title: { en: 'Ready to Build Your Team?', es: '¿Listo para Construir tu Equipo?' },
      description: {
        en: "Let's discuss your hiring needs and how we can help you secure exceptional talent.",
        es: 'Hablemos sobre tus necesidades de contratación y cómo podemos ayudarte a asegurar talento excepcional.'
      },
      ctaPrimary: { en: 'Contact Us', es: 'Contáctanos' },
      ctaSecondary: { en: 'Schedule a Call', es: 'Agendar una Llamada' }
    },
    contactVariant: 'acquisition'
  };

  return (
    <>
      <Helmet>
        <title>{language === 'es' ? 'Shore - Adquisición de Talento' : 'Shore - Talent Acquisition'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Adquisición de Talento' : 'Shore - Talent Acquisition'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Adquisición de Talento' : 'Shore - Talent Acquisition'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>

      <SolutionTemplate 
        solutionData={solutionData}
        overrides={overrides}
        products={products}
        themeColor="amber"
      />
    </>
  );
}