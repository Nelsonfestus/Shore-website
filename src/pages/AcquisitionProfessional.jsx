import React from 'react';
import SolutionTemplate from '../components/templates/SolutionTemplate';
import { useLanguage } from '../components/LanguageContext';

export default function AcquisitionProfessional() {
  const { language } = useLanguage();

  const solutionData = {
    name: {
      en: 'Professional Recruitment',
      es: 'Reclutamiento Profesional'
    },
    description: {
      en: 'Strategic recruitment for middle management, managers, and specialized professionals across all functions.',
      es: 'Reclutamiento estratégico para mandos medios, gerentes y profesionales especializados en todas las funcionalidades.'
    }
  };

  const relatedServices = [
    {
      name: { en: 'Talent Mapping', es: 'Mapeo de Talento' },
      tagline: { en: 'Strategic intelligence for future leadership', es: 'Inteligencia estratégica para el liderazgo futuro' },
      description: { en: 'Proactive talent identification and market intelligence for succession planning and competitive advantage.', es: 'Identificación proactiva de talento e inteligencia de mercado para planificación de sucesión y ventaja competitiva.' },
      route: 'AcquisitionTalentMapping',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
      badge: { en: 'INTELLIGENCE', es: 'INTELIGENCIA' },
      badgeColor: 'from-purple-400 to-purple-500',
      features: [
        { en: 'Competitive market intelligence', es: 'Inteligencia de mercado competitiva' },
        { en: 'Talent pipeline development', es: 'Desarrollo de pipeline de talento' },
        { en: 'Succession planning support', es: 'Apoyo en planificación de sucesión' }
      ]
    },
    {
      name: { en: 'Mass Recruitment & RPO', es: 'Reclutamiento Masivo y RPO' },
      tagline: { en: 'Scalable recruitment for high-volume needs', es: 'Reclutamiento escalable para necesidades de alto volumen' },
      description: { en: 'End-to-end recruitment process outsourcing and mass hiring solutions for rapid organizational growth.', es: 'Outsourcing de procesos de reclutamiento y soluciones de contratación masiva para crecimiento organizacional rápido.' },
      route: 'AcquisitionMassRPO',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80',
      badge: { en: 'SCALABLE', es: 'ESCALABLE' },
      badgeColor: 'from-orange-400 to-orange-500',
      features: [
        { en: 'High-volume hiring capability', es: 'Capacidad de contratación de alto volumen' },
        { en: 'Dedicated recruitment teams', es: 'Equipos de reclutamiento dedicados' },
        { en: 'Technology-enabled efficiency', es: 'Eficiencia habilitada por tecnología' }
      ]
    },
    {
      name: { en: 'Interim Management', es: 'Gestión Interina' },
      tagline: { en: 'Immediate leadership for critical moments', es: 'Liderazgo inmediato para momentos críticos' },
      description: { en: 'Experienced executives ready to step in and lead during transitions, crises, or transformation initiatives.', es: 'Ejecutivos experimentados listos para intervenir y liderar durante transiciones, crisis o iniciativas de transformación.' },
      route: 'AcquisitionInterim',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
      badge: { en: 'URGENT', es: 'URGENTE' },
      badgeColor: 'from-red-400 to-red-500',
      features: [
        { en: 'Immediate availability', es: 'Disponibilidad inmediata' },
        { en: 'Crisis management expertise', es: 'Experiencia en gestión de crisis' },
        { en: 'Flexible engagement terms', es: 'Términos de compromiso flexibles' }
      ]
    },
    {
      name: { en: 'Executive Search', es: 'Búsqueda Ejecutiva' },
      tagline: { en: 'C-Suite and senior leadership recruitment', es: 'Reclutamiento de C-Suite y liderazgo senior' },
      description: { en: 'Premier executive search services for board members, C-suite, and senior leadership positions.', es: 'Servicios premier de búsqueda ejecutiva para miembros de junta directiva, C-suite y posiciones de liderazgo senior.' },
      route: 'ExecutiveSearch',
      image: `https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/469ec8b3c_image.png?t=${Date.now()}`,
      badge: { en: 'EXECUTIVE', es: 'EJECUTIVO' },
      badgeColor: 'from-blue-400 to-blue-500',
      features: [
        { en: 'C-Suite specialization', es: 'Especialización en C-Suite' },
        { en: 'Global search capability', es: 'Capacidad de búsqueda global' },
        { en: 'Rigorous assessment process', es: 'Proceso de evaluación riguroso' }
      ]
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
      badge: { en: 'Professional Recruitment', es: 'Reclutamiento Profesional' },
      title: { en: 'Professional Recruitment', es: 'Reclutamiento Profesional' },
      subtitle: { en: 'STRATEGIC RECRUITMENT FOR KEY ROLES', es: 'RECLUTAMIENTO ESTRATÉGICO PARA ROLES CLAVE' },
      description: {
        en: 'Build your management team with experienced professionals who drive operational excellence and strategic execution.',
        es: 'Construya su equipo gerencial con profesionales experimentados que impulsen la excelencia operativa y la ejecución estratégica.'
      },
      ctaPrimary: { en: 'Get Started', es: 'Comenzar' },
      ctaSecondary: { en: 'Learn More', es: 'Conocer Más' },
      backgroundImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/91d8995dd_image.png',
      overlayStyles: [
        { type: 'filter', value: 'blur(1.5px)' },
        { type: 'gradient', value: 'linear-gradient(to bottom, rgba(10, 22, 40, 0.75), rgba(10, 22, 40, 0.85), rgba(10, 22, 40, 0.90))' },
        { type: 'gradient', value: 'linear-gradient(to right, rgba(10, 22, 40, 0.70), transparent, rgba(10, 22, 40, 0.70))' }
      ]
    },
    overviewBenefits: {
      title: { en: 'Overview & Benefits', es: 'Descripción General y Beneficios' },
      description: {
        en: 'Since 1960, Shore has been Mexico\'s premier talent acquisition firm with an unmatched reputation and ethics. We specialize in headhunting for middle management, professionals, managers, and supervisors across multiple functions. Our personalized consulting approach serves both clients and candidates, offering strategic advice throughout and beyond the search process, including business transformation, performance optimization, and ROI consulting.',
        es: 'Desde 1960, Shore es la empresa líder en adquisición de talento en México con una reputación y ética sin precedentes. Nos especializamos en headhunting para mandos intermedios, profesionales, managers, gerentes y supervisores en distintas funcionalidades. Nuestro enfoque de consultoría personalizado sirve tanto a clientes como candidatos, ofreciendo asesoría estratégica durante y más allá del proceso de búsqueda, incluyendo transformación de negocio, optimización de desempeño y consultoría de ROI.'
      },
      points: [
        { en: 'Record-breaking 4-week placement process without sacrificing quality', es: 'Proceso de colocación en tiempo récord de 4 semanas sin sacrificar calidad' },
        { en: 'National coverage through offices in Monterrey, Guadalajara, Querétaro, and Mexico City', es: 'Cobertura nacional a través de oficinas en Monterrey, Guadalajara, Querétaro y Ciudad de México' },
        { en: 'Global reach with 60+ offices in 25 countries', es: 'Alcance global con más de 60 oficinas en 25 países' },
        { en: 'Deep market knowledge and relationships with leading chambers and associations', es: 'Profundo conocimiento del mercado y relaciones con principales cámaras y asociaciones' },
        { en: '65+ years of experience delivering measurable, tangible results', es: 'Más de 65 años de experiencia entregando resultados tangibles y medibles' },
        { en: 'Search Intelligence to identify and attract the right candidates globally', es: 'Search Intelligence para identificar y atraer los candidatos adecuados globalmente' }
      ]
    },
    proofStats: [
      {
        value: { en: '65+', es: '65+' },
        label: { en: 'YEARS', es: 'AÑOS' },
        caption: { en: 'of excellence in Mexico', es: 'de excelencia en México' }
      },
      {
        value: { en: '4', es: '4' },
        label: { en: 'WEEKS', es: 'SEMANAS' },
        caption: { en: 'average time-to-hire', es: 'tiempo promedio de contratación' }
      },
      {
        value: { en: '60+', es: '60+' },
        label: { en: 'OFFICES', es: 'OFICINAS' },
        caption: { en: 'in 25 countries worldwide', es: 'en 25 países a nivel mundial' }
      },
      {
        value: { en: '4', es: '4' },
        label: { en: 'LOCATIONS', es: 'UBICACIONES' },
        caption: { en: 'across Mexico', es: 'en México' }
      }
    ],
    productsHeading: {
      title: { en: 'Explore Other Acquisition Services', es: 'Explora Otros Servicios de Adquisición' }
    },
    benefits: {
      title: { en: 'Our Competitive Advantages', es: 'Nuestras Ventajas Competitivas' },
      items: [
        {
          icon: 'Target',
          label: { en: 'Recruitment & Selection Excellence', es: 'Excelencia en Reclutamiento y Selección' },
          description: { en: 'We recruit executives perfectly aligned to position profiles, presenting talent ready for your company\'s challenges. We add value by considering your ROI and place candidates in record time for the industry without sacrificing quality.', es: 'Reclutamos ejecutivos adecuados al perfil del puesto, presentando talento que está listo para los retos de la empresa. Valor agregado tomando en cuenta el ROI de nuestros clientes y colocamos al candidato en tiempo récord para la industria sin sacrificar calidad.' }
        },
        {
          icon: 'Building2',
          label: { en: 'Robust Infrastructure', es: 'Infraestructura Robusta' },
          description: { en: 'Complete coverage across Mexico through our offices in Monterrey, Guadalajara, Querétaro, and Mexico City. Global reach with 60+ offices in 25 countries. Search Intelligence capabilities to identify and attract the right candidates from anywhere in the world.', es: 'Cobertura en toda la República a través de nuestras oficinas en Monterrey, Guadalajara, Querétaro y Ciudad de México. Cobertura global en más de 60 oficinas en 25 países. Search Intelligence para identificar y atraer a los candidatos adecuados de cualquier parte del mundo.' }
        },
        {
          icon: 'TrendingUp',
          label: { en: 'Deep Market Knowledge', es: 'Conocimiento Profundo del Mercado' },
          description: { en: 'Strong relationships with leading chambers, associations, company executives, professional associations, and universities. Custom-tailored projects. Regional Human Capital solutions with local expertise. Understanding of current macroeconomic environment and markets.', es: 'Relación con las principales cámaras y asociaciones, directivos de empresas, colegios y universidades. Proyectos a la medida. Soluciones de Capital Humano de carácter regional con un toque local. Entendimiento del entorno macroeconómico actual y los mercados.' }
        },
        {
          icon: 'Award',
          label: { en: 'Quality & Experience', es: 'Calidad y Experiencia' },
          description: { en: 'We view each client as a partner. The highest ethics and quality in the market. Total confidentiality. Highly qualified and specialized consultants. 65 years of market experience. Measurable impact with tangible, specific results.', es: 'Vemos a cada cliente como un socio. La más alta ética y calidad en el mercado. Total confidencialidad. Consultores altamente calificados y especializados. 65 años de experiencia en el mercado. Impacto Medible en Resultados tangibles y puntuales.' }
        },
        {
          icon: 'Briefcase',
          label: { en: 'Functional & Industry Expertise', es: 'Experiencia Funcional e Industrial' },
          description: { en: 'Deep functional expertise across Corporate Affairs, IT Management & Cybersecurity, Data Analytics, Executive Areas, Marketing & Sales, HR Management, Accounting-Finance, Operations, Supply Chain Control, Production Supervisors, and Legal. Specialized by industry including Pharmaceutical, Manufacturing, Automotive, Healthcare, Professional Services, Retail, Petrochemical-Gas, Energy, Insurance, Finance, IT, Communications, Food & Beverage, Chemicals, and Hospitality-Tourism.', es: 'Experiencia funcional profunda en Corporate Affairs, Gerencias de TI y Ciberseguridad, Analytics de Datos, Áreas Directivas, Marketing y Ventas, Gerencia Recursos Humanos, Contabilidad-Finanzas, Operaciones, Control Cadenas de Suministros, Supervisores de Producción y Legal. Especialidad por industria incluyendo Farmacéutica, Industrial-Manufactura, Automotriz, Salud, Services Profesionales, Consumo-Retail, Petroquímica-Gas, Energía, Seguros, Finanzas, TI-Tecnología de la Información, Comunicaciones, Alimentos y Bebidas, Químicos y Hospitalidad-Turismo.' }
        }
      ]
    },
    processSteps: {
      title: { en: 'Our Unique Methodology', es: 'Nuestra Metodología Única' },
      subtitle: { en: 'An innovative 9-step headhunting approach with close monitoring for middle management levels, delivering executives in 4 weeks', es: 'Un enfoque innovador de headhunting en 9 pasos con seguimiento cercano para niveles medios, entregando ejecutivos en 4 semanas' },
      steps: [
        {
          title: { en: 'Position Analysis & Requirements', es: 'Análisis del Puesto y Requerimientos' },
          description: { en: 'Deep understanding of organizational structure, role responsibilities, technical competencies, and cultural fit requirements that define success for the position and hiring leader.', es: 'Comprensión profunda de la estructura organizacional, responsabilidades del rol, competencias técnicas y requisitos de ajuste cultural que definen el éxito para la posición y el líder contratante.' }
        },
        {
          title: { en: 'Strategic Search & Sourcing', es: 'Búsqueda y Abastecimiento Estratégico' },
          description: { en: 'Leveraging our Search Intelligence capabilities, extensive professional networks, industry relationships, and global reach to identify both active and passive candidates across Mexico and internationally.', es: 'Aprovechando nuestras capacidades de Search Intelligence, extensas redes profesionales, relaciones industriales y alcance global para identificar candidatos activos y pasivos en México e internacionalmente.' }
        },
        {
          title: { en: 'Initial Screening & Evaluation', es: 'Filtrado y Evaluación Inicial' },
          description: { en: 'Rigorous preliminary assessment of candidates against position requirements, including technical qualifications, career trajectory, cultural alignment, and motivation factors.', es: 'Evaluación preliminar rigurosa de candidatos contra los requisitos de la posición, incluyendo calificaciones técnicas, trayectoria profesional, alineación cultural y factores de motivación.' }
        },
        {
          title: { en: 'In-Depth Interviews & Assessment', es: 'Entrevistas a Profundidad y Evaluación' },
          description: { en: 'Comprehensive candidate interviews evaluating technical competencies, leadership capabilities, behavioral patterns, and values alignment using our proven assessment methodologies.', es: 'Entrevistas exhaustivas a candidatos evaluando competencias técnicas, capacidades de liderazgo, patrones conductuales y alineación de valores usando nuestras metodologías de evaluación probadas.' }
        },
        {
          title: { en: 'Reference Verification', es: 'Verificación de Referencias' },
          description: { en: 'Thorough reference checks with former supervisors, colleagues, and direct reports to validate performance, leadership style, and cultural fit.', es: 'Verificación exhaustiva de referencias con supervisores anteriores, colegas y reportes directos para validar desempeño, estilo de liderazgo y ajuste cultural.' }
        },
        {
          title: { en: 'Candidate Presentation & Reports', es: 'Presentación de Candidatos e Informes' },
          description: { en: 'Detailed presentation of qualified candidates with comprehensive assessment reports, strategic recommendations, and comparative analysis to support informed decision-making.', es: 'Presentación detallada de candidatos calificados con informes de evaluación exhaustivos, recomendaciones estratégicas y análisis comparativo para apoyar la toma de decisiones informada.' }
        },
        {
          title: { en: 'Client Interview Coordination', es: 'Coordinación de Entrevistas con Cliente' },
          description: { en: 'Facilitation of all interview stages with hiring managers and stakeholders, providing interview guides, feedback collection, and candidate management throughout the process.', es: 'Facilitación de todas las etapas de entrevistas con gerentes de contratación y stakeholders, proporcionando guías de entrevista, recolección de retroalimentación y gestión de candidatos durante el proceso.' }
        },
        {
          title: { en: 'Offer Negotiation & Closing', es: 'Negociación y Cierre de Oferta' },
          description: { en: 'Expert support in offer structuring, salary negotiation, benefits discussion, and acceptance management to ensure successful candidate closure while protecting client interests.', es: 'Soporte experto en estructuración de oferta, negociación salarial, discusión de beneficios y gestión de aceptación para asegurar cierre exitoso del candidato mientras se protegen los intereses del cliente.' }
        },
        {
          title: { en: 'Integration & Follow-up', es: 'Integración y Seguimiento' },
          description: { en: 'Post-placement support including onboarding assistance, 90-day check-ins, and ongoing consultation to ensure successful integration and long-term retention with guarantee coverage.', es: 'Soporte post-colocación incluyendo asistencia de incorporación, seguimientos de 90 días y consultoría continua para asegurar integración exitosa y retención a largo plazo con cobertura de garantía.' }
        }
      ]
    },
    finalCTA: {
      title: { en: 'Ready to Build Your Professional Team?', es: '¿Listo para Construir su Equipo Profesional?' },
      description: {
        en: "Let's discuss your management and specialized professional hiring needs and how we can deliver exceptional talent efficiently.",
        es: 'Hablemos sobre sus necesidades de contratación gerencial y de profesionales especializados y cómo podemos entregar talento excepcional eficientemente.'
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