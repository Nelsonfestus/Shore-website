import React from 'react';
import SolutionTemplate from '../components/templates/SolutionTemplate';
import { useLanguage } from '../components/LanguageContext';

export default function AcquisitionMassRPO() {
  const { language } = useLanguage();

  const solutionData = {
    name: {
      en: 'Mass Recruitment & RPO',
      es: 'Reclutamiento Masivo y RPO'
    },
    description: {
      en: 'Large-scale recruitment solutions for operational roles with proven methodology for high-volume hiring.',
      es: 'Soluciones de reclutamiento a gran escala para roles operativos con metodología probada para contratación de alto volumen.'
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
      name: { en: 'Talent Mapping', es: 'Mapeo de Talento' },
      tagline: { en: 'Strategic intelligence for future leadership', es: 'Inteligencia estratégica para el liderazgo futuro' },
      route: 'AcquisitionTalentMapping',
      iconColor: 'bg-purple-500'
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
      badge: { en: 'Mass Recruitment & RPO', es: 'Reclutamiento Masivo y RPO' },
      title: { en: 'Mass Recruitment & RPO', es: 'Reclutamiento Masivo y RPO' },
      subtitle: { en: 'SCALABLE RECRUITMENT FOR HIGH-VOLUME NEEDS', es: 'RECLUTAMIENTO ESCALABLE PARA NECESIDADES DE ALTO VOLUMEN' },
      description: {
        en: 'Deploy proven methodologies and dedicated teams to execute large-scale hiring initiatives efficiently and cost-effectively.',
        es: 'Despliegue metodologías probadas y equipos dedicados para ejecutar iniciativas de contratación a gran escala de manera eficiente y rentable.'
      },
      ctaPrimary: { en: 'Get Started', es: 'Comenzar' },
      ctaSecondary: { en: 'Learn More', es: 'Conocer Más' },
      backgroundImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/bfbbc229c_image.png',
      overlayStyles: [
        { type: 'filter', value: 'blur(1.5px)' },
        { type: 'gradient', value: 'linear-gradient(to bottom, rgba(10, 22, 40, 0.75), rgba(10, 22, 40, 0.85), rgba(10, 22, 40, 0.90))' },
        { type: 'gradient', value: 'linear-gradient(to right, rgba(10, 22, 40, 0.70), transparent, rgba(10, 22, 40, 0.70))' }
      ]
    },
    overviewBenefits: {
      title: { en: 'Overview & Benefits', es: 'Descripción General y Beneficios' },
      description: {
        en: 'Our mass recruitment and RPO solutions deliver scalable, cost-effective hiring for high-volume operational roles. With proven methodologies and dedicated teams, we execute large-scale recruitment campaigns across multiple locations while maintaining consistent quality and efficiency.',
        es: 'Nuestras soluciones de reclutamiento masivo y RPO ofrecen contratación escalable y rentable para roles operativos de alto volumen. Con metodologías probadas y equipos dedicados, ejecutamos campañas de reclutamiento a gran escala en múltiples ubicaciones mientras mantenemos calidad y eficiencia consistentes.'
      },
      points: [
        { en: 'Proven track record with 4,000+ placements', es: 'Historial comprobado con 4,000+ colocaciones' },
        { en: 'Multi-location coordination and execution', es: 'Coordinación y ejecución multi-ubicación' },
        { en: 'Up to 40% reduction in recruitment costs', es: 'Hasta 40% de reducción en costos de reclutamiento' },
        { en: 'Dedicated recruitment teams for your needs', es: 'Equipos de reclutamiento dedicados para sus necesidades' },
        { en: 'Rapid scalability based on business demands', es: 'Escalabilidad rápida según demandas del negocio' },
        { en: 'Standardized processes ensuring quality', es: 'Procesos estandarizados asegurando calidad' }
      ]
    },
    proofStats: [],
    productsHeading: {
      title: { en: 'Explore Other Acquisition Services', es: 'Explora Otros Servicios de Adquisición' }
    },
    benefits: {
      title: { en: 'Advantages of Our Mass Recruitment & RPO Solutions', es: 'Ventajas de Nuestras Soluciones de Reclutamiento Masivo y RPO' },
      items: [
        {
          icon: 'Factory',
          label: { en: 'High-Volume Hiring Expertise', es: 'Experiencia en Contratación de Alto Volumen' },
          description: { en: 'Proven track record of successfully managing large-scale recruitment campaigns, having placed over 4,000+ operational professionals across diverse industries with consistent quality and efficiency.', es: 'Historial comprobado de gestión exitosa de campañas de reclutamiento a gran escala, habiendo colocado más de 4,000+ profesionales operativos en diversas industrias con calidad y eficiencia consistentes.' }
        },
        {
          icon: 'Building',
          label: { en: 'Multi-Location Coordination', es: 'Coordinación Multi-Ubicación' },
          description: { en: 'Seamless execution across multiple geographical locations simultaneously, ensuring standardized processes, consistent candidate quality, and unified employer branding regardless of site location or regional dynamics.', es: 'Ejecución sin problemas en múltiples ubicaciones geográficas simultáneamente, asegurando procesos estandarizados, calidad consistente de candidatos y branding empleador unificado independientemente de la ubicación del sitio o dinámicas regionales.' }
        },
        {
          icon: 'DollarSign',
          label: { en: 'Cost Optimization & ROI', es: 'Optimización de Costos y ROI' },
          description: { en: 'Reduce recruitment costs by up to 40% through economies of scale, technology leverage, and process optimization while improving quality of hire and reducing turnover in operational roles.', es: 'Reduzca costos de reclutamiento hasta un 40% a través de economías de escala, aprovechamiento de tecnología y optimización de procesos mientras mejora la calidad de contratación y reduce la rotación en roles operativos.' }
        },
        {
          icon: 'Users',
          label: { en: 'Dedicated Recruitment Teams', es: 'Equipos de Reclutamiento Dedicados' },
          description: { en: 'Access to specialized recruitment professionals who focus exclusively on your hiring needs, bringing deep industry knowledge, proven methodologies, and commitment to your organizational success.', es: 'Acceso a profesionales de reclutamiento especializados que se enfocan exclusivamente en sus necesidades de contratación, aportando conocimiento profundo de la industria, metodologías probadas y compromiso con su éxito organizacional.' }
        },
        {
          icon: 'Zap',
          label: { en: 'Rapid Scalability & Flexibility', es: 'Escalabilidad Rápida y Flexibilidad' },
          description: { en: 'Quickly scale recruitment capacity up or down based on business demands, seasonal fluctuations, or market opportunities without the overhead costs and risks of maintaining internal teams.', es: 'Escale rápidamente la capacidad de reclutamiento hacia arriba o hacia abajo según las demandas del negocio, fluctuaciones estacionales u oportunidades de mercado sin los costos generales y riesgos de mantener equipos internos.' }
        }
      ]
    },
    processSteps: {
      title: { en: 'Our Mass Recruitment & RPO Methodology', es: 'Nuestra Metodología de Reclutamiento Masivo y RPO' },
      subtitle: { en: 'A proven framework for efficient, large-scale talent acquisition', es: 'Un marco probado para la adquisición eficiente de talento a gran escala' },
      steps: [
        {
          title: { en: 'Strategic Planning & Infrastructure Setup', es: 'Planificación Estratégica y Configuración de Infraestructura' },
          description: { en: 'Comprehensive program design including volume forecasting, timeline development, resource allocation, technology platform implementation, and establishment of governance structures and reporting frameworks.', es: 'Diseño integral del programa incluyendo pronóstico de volumen, desarrollo de cronograma, asignación de recursos, implementación de plataforma tecnológica y establecimiento de estructuras de gobernanza y marcos de informes.' }
        },
        {
          title: { en: 'Multi-Channel Sourcing Strategy', es: 'Estrategia de Abastecimiento Multi-Canal' },
          description: { en: 'Deploy comprehensive sourcing strategies leveraging job boards, social media, employee referrals, community partnerships, and talent networks to build robust candidate pipelines meeting volume and quality requirements.', es: 'Despliegue estrategias integrales de abastecimiento aprovechando bolsas de trabajo, redes sociales, referencias de empleados, asociaciones comunitarias y redes de talento para construir pipelines robustos de candidatos que cumplan con requisitos de volumen y calidad.' }
        },
        {
          title: { en: 'Efficient Screening & Assessment', es: 'Filtrado y Evaluación Eficiente' },
          description: { en: 'Implement standardized screening processes using technology-enabled assessments, structured interviews, and competency evaluations to efficiently process high volumes while maintaining consistent quality standards.', es: 'Implemente procesos de filtrado estandarizados utilizando evaluaciones habilitadas por tecnología, entrevistas estructuradas y evaluaciones de competencias para procesar eficientemente altos volúmenes mientras mantiene estándares de calidad consistentes.' }
        },
        {
          title: { en: 'Coordinated Interview & Selection', es: 'Entrevista y Selección Coordinada' },
          description: { en: 'Manage complex interview logistics across multiple locations and hiring managers, providing candidate management systems, interview scheduling automation, and decision-support tools to accelerate time-to-hire.', es: 'Gestione logística compleja de entrevistas en múltiples ubicaciones y gerentes de contratación, proporcionando sistemas de gestión de candidatos, automatización de programación de entrevistas y herramientas de apoyo a decisiones para acelerar el tiempo de contratación.' }
        },
        {
          title: { en: 'Streamlined Offer & Onboarding', es: 'Oferta y Incorporación Optimizada' },
          description: { en: 'Execute efficient offer management and pre-boarding processes, ensuring high acceptance rates through timely communication, competitive offer positioning, and positive candidate experience throughout the journey.', es: 'Ejecute gestión eficiente de ofertas y procesos de pre-incorporación, asegurando altas tasas de aceptación a través de comunicación oportuna, posicionamiento competitivo de ofertas y experiencia positiva del candidato durante todo el recorrido.' }
        },
        {
          title: { en: 'Performance Analytics & Optimization', es: 'Análisis de Rendimiento y Optimización' },
          description: { en: 'Continuous monitoring of key metrics including time-to-fill, cost-per-hire, source effectiveness, quality of hire, and retention rates, with regular reporting and process refinement to optimize outcomes.', es: 'Monitoreo continuo de métricas clave incluyendo tiempo de llenado, costo por contratación, efectividad de fuentes, calidad de contratación y tasas de retención, con informes regulares y refinamiento de procesos para optimizar resultados.' }
        }
      ]
    },
    finalCTA: {
      title: { en: 'Scale Your Workforce with Confidence', es: 'Escale su Fuerza Laboral con Confianza' },
      description: {
        en: "Let's discuss how our mass recruitment and RPO solutions can help you efficiently build your operational teams at scale.",
        es: 'Hablemos de cómo nuestras soluciones de reclutamiento masivo y RPO pueden ayudarle a construir eficientemente sus equipos operativos a escala.'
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