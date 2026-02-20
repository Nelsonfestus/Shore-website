import React from 'react';
import SolutionTemplate from '../components/templates/SolutionTemplate';
import { useLanguage } from '../components/LanguageContext';

export default function AcquisitionTalentMapping() {
  const { language } = useLanguage();

  const solutionData = {
    name: {
      en: 'Talent Mapping',
      es: 'Mapeo de Talento'
    },
    description: {
      en: 'Proactive talent identification for key positions, ensuring leadership continuity and succession planning.',
      es: 'Identificación proactiva de talento para posiciones clave, asegurando continuidad de liderazgo y planificación de sucesión.'
    }
  };

  const relatedServices = [
    {
      name: { en: 'Professional Recruitment', es: 'Reclutamiento Profesional' },
      tagline: { en: 'Strategic recruitment for key roles', es: 'Reclutamiento estratégico para roles clave' },
      route: 'AcquisitionProfessional',
      iconColor: 'bg-green-500'
    },
    {
      name: { en: 'Mass Recruitment & RPO', es: 'Reclutamiento Masivo y RPO' },
      tagline: { en: 'Scalable recruitment for high-volume needs', es: 'Reclutamiento escalable para necesidades de alto volumen' },
      route: 'AcquisitionMassRPO',
      iconColor: 'bg-orange-500'
    },
    {
      name: { en: 'Interim Management', es: 'Gestión Interina' },
      tagline: { en: 'Immediate leadership for critical moments', es: 'Liderazgo inmediato para momentos críticos' },
      route: 'AcquisitionInterim',
      iconColor: 'bg-teal-500'
    },
    {
      name: { en: 'Executive Search', es: 'Búsqueda Ejecutiva' },
      tagline: { en: 'C-Suite and senior leadership recruitment', es: 'Reclutamiento de C-Suite y liderazgo senior' },
      route: 'ExecutiveSearch',
      iconColor: 'bg-blue-500'
    }
  ];

  const overrides = {
    breadcrumbs: [
      { label: { en: 'Home', es: 'Inicio' }, route: 'Home' },
      { label: { en: 'Solutions', es: 'Soluciones' }, route: 'Home' },
      { label: { en: 'Talent Acquisition', es: 'Adquisición de Talento' }, route: 'AcquisitionSearch' },
      { label: solutionData.name, route: null }
    ],
    hero: {
      fullBleed: false,
      badge: { en: 'Talent Mapping', es: 'Mapeo de Talento' },
      title: { en: 'Talent Mapping', es: 'Mapeo de Talento' },
      subtitle: { en: 'STRATEGIC INTELLIGENCE FOR FUTURE LEADERSHIP', es: 'INTELIGENCIA ESTRATÉGICA PARA EL LIDERAZGO FUTURO' },
      description: {
        en: 'Build a strategic talent pipeline and gain competitive intelligence to ensure leadership continuity and organizational resilience.',
        es: 'Construya una cantera estratégica de talento y obtenga inteligencia competitiva para asegurar la continuidad del liderazgo y la resiliencia organizacional.'
      },
      ctaPrimary: { en: 'Get Started', es: 'Comenzar' },
      ctaSecondary: { en: 'Learn More', es: 'Conocer Más' },
      backgroundImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/1f4695fe2_image.png',
      overlayStyles: [
        { type: 'gradient', value: 'linear-gradient(to bottom, rgba(10, 22, 40, 0.70), rgba(10, 22, 40, 0.85))' },
        { type: 'gradient', value: 'linear-gradient(to right, rgba(10, 22, 40, 0.55), transparent, rgba(10, 22, 40, 0.55))' }
      ]
    },
    overviewBenefits: {
      title: { en: 'Overview & Benefits', es: 'Descripción General y Beneficios' },
      description: {
        en: 'Our talent mapping service provides strategic intelligence about available talent in your market. We proactively identify and profile high-potential candidates for critical positions before vacancies occur, ensuring leadership continuity and reducing succession risks.',
        es: 'Nuestro servicio de mapeo de talento proporciona inteligencia estratégica sobre el talento disponible en su mercado. Identificamos y perfilamos proactivamente candidatos de alto potencial para posiciones críticas antes de que ocurran vacantes, asegurando continuidad de liderazgo y reduciendo riesgos de sucesión.'
      },
      points: [
        { en: 'Proactive identification of future leaders', es: 'Identificación proactiva de futuros líderes' },
        { en: 'Competitive market intelligence and insights', es: 'Inteligencia e insights competitivos del mercado' },
        { en: 'Detailed talent landscape reporting', es: 'Informes detallados del panorama de talento' },
        { en: 'Strategic succession planning support', es: 'Apoyo estratégico en planificación de sucesión' },
        { en: 'Ongoing talent pipeline development', es: 'Desarrollo continuo de pipeline de talento' },
        { en: 'Reduced time-to-fill for critical roles', es: 'Tiempo reducido de llenado para roles críticos' }
      ]
    },
    proofStats: [],
    productsHeading: {
      title: { en: 'Explore Other Acquisition Services', es: 'Explora Otros Servicios de Adquisición' },
      subtitle: { en: 'Comprehensive talent solutions for every organizational need', es: 'Soluciones integrales de talento para cada necesidad organizacional' }
    },
    strategicValue: {
      title: { en: 'Strategic Value of Talent Mapping', es: 'Valor Estratégico del Mapeo de Talento' },
      subtitle: { en: 'Transform how you plan for leadership continuity and competitive advantage', es: 'Transforme cómo planifica la continuidad de liderazgo y ventaja competitiva' },
      items: [
        {
          icon: 'TrendingUp',
          label: { en: 'Proactive Succession Planning', es: 'Planificación de Sucesión Proactiva' },
          description: { en: 'Identify and develop internal talent while mapping external candidates for critical roles, ensuring seamless leadership transitions and reducing succession risks that could impact business continuity.', es: 'Identifique y desarrolle talento interno mientras mapea candidatos externos para roles críticos, asegurando transiciones de liderazgo fluidas y reduciendo riesgos de sucesión que podrían impactar la continuidad del negocio.' }
        },
        {
          icon: 'Globe',
          label: { en: 'Competitive Market Intelligence', es: 'Inteligencia de Mercado Competitiva' },
          description: { en: 'Gain comprehensive insights into talent availability, compensation benchmarks, competitor movements, and emerging skill trends to inform strategic workforce planning and maintain competitive advantage.', es: 'Obtenga información exhaustiva sobre disponibilidad de talento, benchmarks de compensación, movimientos de competidores y tendencias emergentes de habilidades para informar la planificación estratégica de la fuerza laboral y mantener ventaja competitiva.' }
        },
        {
          icon: 'Shield',
          label: { en: 'Risk Mitigation & Continuity', es: 'Mitigación de Riesgos y Continuidad' },
          description: { en: 'Pre-identify qualified candidates for key positions before vacancies occur, minimizing disruption costs, reducing time-to-fill by up to 60%, and protecting organizational knowledge and momentum.', es: 'Pre-identifique candidatos calificados para posiciones clave antes de que ocurran vacantes, minimizando costos de interrupción, reduciendo el tiempo de llenado hasta un 60% y protegiendo el conocimiento y momentum organizacional.' }
        },
        {
          icon: 'Users',
          label: { en: 'Strategic Talent Pool Development', es: 'Desarrollo de Pool de Talento Estratégico' },
          description: { en: 'Build relationships with high-potential candidates before you need them, creating a warm talent pipeline that accelerates recruitment when opportunities arise and strengthens employer brand positioning.', es: 'Construya relaciones con candidatos de alto potencial antes de necesitarlos, creando una cantera de talento cálida que acelera el reclutamiento cuando surgen oportunidades y fortalece el posicionamiento de marca empleadora.' }
        },
        {
          icon: 'FileText',
          label: { en: 'Data-Driven Decision Making', es: 'Toma de Decisiones Basada en Datos' },
          description: { en: 'Receive detailed talent landscape reports, organizational charts of competitor leadership, skill availability analytics, and strategic recommendations to optimize hiring strategies and investment decisions.', es: 'Reciba informes detallados del panorama de talento, organigramas del liderazgo de competidores, análisis de disponibilidad de habilidades y recomendaciones estratégicas para optimizar estrategias de contratación y decisiones de inversión.' }
        }
      ]
    },
    processSteps: {
      title: { en: 'Our Talent Mapping Methodology', es: 'Nuestra Metodología de Mapeo de Talento' },
      subtitle: { en: 'A comprehensive intelligence approach to identify and engage future leaders', es: 'Un enfoque integral de inteligencia para identificar y comprometer futuros líderes' },
      steps: [
        {
          title: { en: 'Strategic Alignment Workshop', es: 'Taller de Alineación Estratégica' },
          description: { en: 'We begin with in-depth consultations to understand your long-term business strategy, organizational goals, growth plans, and critical talent requirements that will drive future success.', es: 'Comenzamos con consultas profundas para comprender su estrategia empresarial a largo plazo, objetivos organizacionales, planes de crecimiento y requisitos críticos de talento que impulsarán el éxito futuro.' }
        },
        {
          title: { en: 'Market Landscape Analysis', es: 'Análisis del Panorama de Mercado' },
          description: { en: 'Comprehensive research into your industry talent ecosystem, including competitor analysis, talent availability by geography and function, compensation trends, and emerging skill requirements in your sector.', es: 'Investigación exhaustiva del ecosistema de talento de su industria, incluyendo análisis de competidores, disponibilidad de talento por geografía y función, tendencias de compensación y requisitos emergentes de habilidades en su sector.' }
        },
        {
          title: { en: 'Target Profile Definition', es: 'Definición de Perfiles Objetivo' },
          description: { en: 'Collaboratively develop detailed profiles for key positions, including technical competencies, leadership attributes, cultural fit criteria, and strategic capabilities required for roles critical to your future.', es: 'Desarrolle colaborativamente perfiles detallados para posiciones clave, incluyendo competencias técnicas, atributos de liderazgo, criterios de ajuste cultural y capacidades estratégicas requeridas para roles críticos para su futuro.' }
        },
        {
          title: { en: 'Talent Identification & Mapping', es: 'Identificación y Mapeo de Talento' },
          description: { en: 'Systematic identification and profiling of high-potential individuals across target organizations, including detailed assessments of their career trajectory, motivations, availability, and potential cultural alignment.', es: 'Identificación y perfilado sistemático de individuos de alto potencial en organizaciones objetivo, incluyendo evaluaciones detalladas de su trayectoria profesional, motivaciones, disponibilidad y potencial alineación cultural.' }
        },
        {
          title: { en: 'Intelligence Report Delivery', es: 'Entrega de Informe de Inteligencia' },
          description: { en: 'Comprehensive reporting including organizational charts, candidate profiles with detailed assessments, market insights, compensation benchmarking, and strategic recommendations for talent acquisition and retention.', es: 'Informes exhaustivos incluyendo organigramas, perfiles de candidatos con evaluaciones detalladas, perspectivas de mercado, benchmarking de compensación y recomendaciones estratégicas para adquisición y retención de talento.' }
        },
        {
          title: { en: 'Ongoing Relationship Management', es: 'Gestión Continua de Relaciones' },
          description: { en: 'We maintain relationships with mapped candidates through strategic engagement, providing regular updates on organizational changes, new opportunities, and market movements to ensure pipeline readiness when needed.', es: 'Mantenemos relaciones con candidatos mapeados a través de compromiso estratégico, proporcionando actualizaciones regulares sobre cambios organizacionales, nuevas oportunidades y movimientos de mercado para asegurar la preparación del pipeline cuando sea necesario.' }
        }
      ]
    },
    finalCTA: {
      title: { en: 'Future-Proof Your Leadership Pipeline', es: 'Asegure su Pipeline de Liderazgo para el Futuro' },
      description: {
        en: "Let's develop a strategic talent mapping initiative to ensure your organization has access to the leaders you'll need tomorrow.",
        es: 'Desarrollemos una iniciativa estratégica de mapeo de talento para asegurar que su organización tenga acceso a los líderes que necesitará mañana.'
      },
      ctaPrimary: { en: 'Contact Us', es: 'Contáctanos' },
      ctaSecondary: { en: 'Schedule a Call', es: 'Agendar una Llamada' }
    },
    contactVariant: 'acquisition'
  };

  return (
    <SolutionTemplate
      solutionData={solutionData}
      overrides={overrides}
      products={relatedServices}
      themeColor="amber"
    />
  );
}