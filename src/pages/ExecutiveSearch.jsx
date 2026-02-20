import React from 'react';
import SolutionTemplate from '../components/templates/SolutionTemplate';
import { getSolutionById } from '../components/utils/solutions';
import { useLanguage } from '../components/LanguageContext';
import { Helmet } from 'react-helmet-async';

export default function ExecutiveSearch() {
  const { language } = useLanguage();
  
  const solutionData = getSolutionById('acquisition-search');

  const metaDescription = language === 'es'
    ? 'Shore México: Búsqueda ejecutiva especializada para C-suite y líderes críticos. Los líderes correctos transforman tu negocio. 65+ años.'
    : 'Shore Mexico: Specialized executive search for C-suite and critical leaders. The right leaders transform your business. 65+ years.';

  const products = [
    {
      id: 'c-suite-search',
      icon: 'Target',
      name: { en: 'C-Suite Search', es: 'Directores Generales y C-Level' },
      category: { en: 'C-Suite Mastery', es: 'Alta Dirección' },
      description: { 
        en: 'CEO, CFO, COO, and other C-level executive placements', 
        es: 'CEO, CFO, COO y posiciones de máximo nivel ejecutivo' 
      },
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/c6973bbf0_image.png',
      route: 'ExecutiveSearchCSuite',
      features: [
        { en: '95% success rate', es: '95% de éxito en colocaciones' },
        { en: '4-week placement', es: 'Resultados en 4 semanas' },
        { en: 'Global network', es: 'Red global de talento' },
        { en: 'Cultural fit assessment', es: 'Evaluación de compatibilidad' }
      ]
    },
    {
      id: 'senior-leadership',
      icon: 'Users',
      name: { en: 'Senior Leadership Search', es: 'Directores y Vicepresidentes' },
      category: { en: 'Leadership Pipeline', es: 'Liderazgo Senior' },
      description: { 
        en: 'VP and Director level leadership placements', 
        es: 'Posiciones de Dirección y Vicepresidencia para tu equipo clave' 
      },
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/c029cdbb7_image.png',
              route: 'ExecutiveSearchSeniorLeadership',
      features: [
        { en: 'Director & VP level', es: 'Nivel Dirección y VP' },
        { en: 'Functional expertise', es: 'Expertise por función' },
        { en: 'Industry specialists', es: 'Especialistas sectoriales' },
        { en: '30-day guarantee', es: 'Garantía de 30 días' }
      ]
    },
    {
      id: 'board-solutions',
      icon: 'Building2',
      name: { en: 'Board Solutions', es: 'Consejos de Administración' },
      category: { en: 'Board Excellence', es: 'Gobierno Corporativo' },
      description: { 
        en: 'Board member recruitment and advisory services', 
        es: 'Reclutamiento de consejeros y servicios de asesoría para juntas directivas' 
      },
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/39decc7e7_YWNNrbIqNcj0i39RF-KYP.png',
              route: 'ExecutiveSearchBoardSolutions',
      features: [
        { en: 'Non-executive directors', es: 'Consejeros independientes' },
        { en: 'Advisory board members', es: 'Comités de asesoría' },
        { en: 'Governance expertise', es: 'Expertise en gobierno corporativo' },
        { en: 'Diversity focus', es: 'Enfoque en diversidad' }
      ]
    },
    {
      id: 'interim-management',
      icon: 'TrendingUp',
      name: { en: 'Interim Management', es: 'Ejecutivos Interinos' },
      category: { en: 'Interim Solutions', es: 'Soluciones Inmediatas' },
      description: { 
        en: 'Temporary executive leadership for critical transitions', 
        es: 'Liderazgo ejecutivo temporal para momentos críticos de tu empresa' 
      },
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/f35272fe7_image.png',
              route: 'ExecutiveSearchInterim',
      features: [
        { en: 'Immediate availability', es: 'Disponibilidad inmediata' },
        { en: 'Crisis management', es: 'Manejo de crisis' },
        { en: 'Transition leadership', es: 'Liderazgo de transición' },
        { en: 'Project-based', es: 'Por proyecto o temporada' }
      ]
    },
    {
      id: 'talent-mapping',
      icon: 'Target',
      name: { en: 'Talent Mapping', es: 'Mapeo de Talento Ejecutivo' },
      category: { en: 'Market Intelligence', es: 'Inteligencia de Mercado' },
      description: { 
        en: 'Market intelligence and competitive talent analysis', 
        es: 'Análisis del mercado de talento y benchmark competitivo' 
      },
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/84e848220_image.png',
              route: 'ExecutiveSearchTalentMapping',
      features: [
        { en: 'Competitive intelligence', es: 'Inteligencia competitiva' },
        { en: 'Market insights', es: 'Análisis de mercado' },
        { en: 'Succession planning', es: 'Planes de sucesión' },
        { en: 'Pipeline development', es: 'Desarrollo de pipeline' }
      ]
    }
  ];

  const overrides = {
    hero: {
      fullBleed: true,
      title: { en: 'Executive Search', es: 'Búsqueda de Ejecutivos' },
      subtitle: { en: 'The Right Leader Changes Everything', es: 'El Líder Adecuado Transforma Tu Empresa' },
      ctaPrimary: { en: 'Start a Conversation', es: 'Agenda una Consulta' },
      ctaSecondary: null,
      backgroundImages: [
                // Executive with binoculars - searching for talent (featured first, longest)
                'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/469ec8b3c_image.png',
                // City skyline at dusk
                'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80',
                // Executive woman with binoculars - leadership vision
                'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/2737c13a5_image.png',
                // Abstract spheres/network
                'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/dbcf558c7_Os4S9SrG3uPnUGUEncH9h.png'
              ],
              overlayStyles: [
                { gradient: 'blue', vignette: 'dark', duration: 10000 },  // Executive - longest lasting
                { gradient: 'blue', vignette: 'dark' },      // City dusk
                { gradient: 'blue', vignette: 'dark' },      // Executive woman
                { gradient: 'minimal', vignette: 'light' }   // Abstract spheres
              ],
      rotationInterval: 6000
    },
    proofStats: [
      { value: { en: '95%', es: '95%' }, label: { en: 'SUCCESS RATE', es: 'TASA DE ÉXITO' }, sublabel: { en: 'Highest placement rate in the industry', es: 'La más alta del sector en colocación de ejecutivos' } },
      { value: { en: '4 Weeks', es: '4 Sem.' }, label: { en: 'AVERAGE SEARCH TIME', es: 'TIEMPO DE BÚSQUEDA' }, sublabel: { en: '3.5x faster than industry average', es: '3.5x más rápido que el mercado' } },
      { value: { en: '40K+', es: '40K+' }, label: { en: 'EXECUTIVES PLACED', es: 'EJECUTIVOS COLOCADOS' }, sublabel: { en: 'C-suite & board level leaders', es: 'Directores generales y miembros de consejo' } },
      { value: { en: '65+', es: '+65' }, label: { en: 'YEARS OF EXPERIENCE', es: 'AÑOS DE TRAYECTORIA' }, sublabel: { en: 'Global executive search expertise', es: 'Especialistas en atracción de talento directivo' } }
    ],
    overview: {
      text: { 
        en: "With over 65 years of experience in Mexico and Latin America, Shore is a leader in executive search and leadership talent consulting. Our Executive Search service—also known as headhunting or executive recruitment—connects organizations with CEOs, CFOs, COOs, and transformational leaders who drive results.",
        es: "Con más de 65 años de experiencia en México y Latinoamérica, Shore es líder en búsqueda de ejecutivos y consultoría de talento directivo. Nuestro servicio de Executive Search —también conocido como headhunting o reclutamiento ejecutivo— conecta a las organizaciones con CEO, CFO, COO y líderes transformacionales que impulsan resultados."
      },
      style: 'subtle'
    },
    productsHeading: {
      title: { en: 'Executive Search Solutions', es: 'Nuestras Soluciones de Talento Directivo' },
      subtitle: { en: 'Comprehensive leadership search services designed to meet your specific organizational needs', es: 'Servicios especializados para encontrar a los líderes que impulsarán el crecimiento de tu organización' }
    },
    benefits: {
      title: { en: 'Why Choose Shore Executive Search', es: '¿Por Qué Confiar en Shore?' },
      subtitle: { en: 'Strategic advantages that set us apart', es: 'Lo que nos diferencia en el mercado' },
      items: [
        { 
          icon: 'Clock', 
          label: { en: 'Unmatched Speed & Efficiency', es: 'Rapidez Sin Precedentes' },
          description: { en: 'Average 4-week placement - 3.5x faster than the 14-week industry standard, minimizing disruption to your business.', es: 'Colocamos en 4 semanas promedio — 3.5x más rápido que el mercado. Tu operación no puede esperar.' }
        },
        { 
          icon: 'Target', 
          label: { en: 'Proven 95% Success Rate', es: '95% de Colocaciones Exitosas' },
          description: { en: 'Industry-leading placement success rate ensures you get the right leader the first time, reducing costly mis-hires.', es: 'Encuentra al líder correcto desde el primer intento. Evita el costo de una mala contratación.' }
        },
        { 
          icon: 'Globe', 
          label: { en: 'Global Reach, Local Intelligence', es: 'Red Global, Conocimiento Local' },
          description: { en: 'Access to executive talent across 32+ countries combined with deep understanding of Mexican and LATAM markets.', es: 'Talento ejecutivo de +32 países con profundo entendimiento del mercado mexicano y latinoamericano.' }
        },
        { 
          icon: 'ClipboardCheck', 
          label: { en: 'Rigorous 9-Step Methodology', es: 'Metodología Probada de 9 Pasos' },
          description: { en: 'From needs assessment to post-placement quality assurance, our proven process ensures exceptional results.', es: 'Desde el diagnóstico inicial hasta el seguimiento post-incorporación. Un proceso que garantiza resultados.' }
        },
        { 
          icon: 'Briefcase', 
          label: { en: 'Industry & Functional Expertise', es: 'Especialistas por Industria' },
          description: { en: 'Specialized consultants with deep knowledge across 8 key industries and all functional leadership roles.', es: 'Consultores expertos en 8 sectores clave y todas las funciones directivas. Hablamos tu idioma.' }
        },
        { 
          icon: 'Users', 
          label: { en: 'Culture Fit & DE&I Focus', es: 'Compatibilidad Cultural y Diversidad' },
          description: { en: 'Beyond skills matching - we assess cultural alignment and champion diversity to build stronger leadership teams.', es: 'Más que habilidades: evaluamos compatibilidad cultural y promovemos diversidad para equipos más fuertes.' }
        },
        { 
          icon: 'Handshake', 
          label: { en: 'Post-Placement Partnership', es: 'Acompañamiento Continuo' },
          description: { en: "60+ years of experience means we're invested in long-term success, not just filling a position.", es: '+60 años de experiencia nos comprometen con tu éxito a largo plazo, no solo con cubrir una vacante.' }
        }
      ]
    },
    industries: {
            title: { en: 'Industry Expertise', es: 'Sectores que Dominamos' },
            subtitle: { en: 'Deep sector knowledge across industries that drive the global economy', es: 'Experiencia comprobada en las industrias que mueven la economía' },
            items: [
              { icon: 'Factory', title: { en: 'INDUSTRIAL & MANUFACTURING', es: 'INDUSTRIAL Y MANUFACTURA' }, description: { en: 'Operations, supply chain, engineering, and production leadership.', es: 'Líderes en operaciones, supply chain, ingeniería y producción.' } },
              { icon: 'Car', title: { en: 'AUTOMOTIVE & AEROSPACE', es: 'AUTOMOTRIZ Y AEROESPACIAL' }, description: { en: 'Automotive OEMs, suppliers, aerospace, and advanced engineering executives.', es: 'Directivos para OEMs, proveedores, aeroespacial e ingeniería avanzada.' } },
              { icon: 'Droplets', title: { en: 'ENERGY, OIL & GAS', es: 'ENERGÍA, PETRÓLEO Y GAS' }, description: { en: 'Energy transition, oil & gas, renewables, and utilities leadership.', es: 'Líderes en transición energética, petróleo, gas, renovables y utilities.' } },
              { icon: 'Building2', title: { en: 'FINANCIAL SERVICES', es: 'SERVICIOS FINANCIEROS' }, description: { en: 'Banking, insurance, investment management, and fintech leadership.', es: 'Ejecutivos para banca, seguros, inversiones y fintech.' } },
              { icon: 'HeartPulse', title: { en: 'HEALTHCARE & PHARMA', es: 'SALUD Y FARMACÉUTICA' }, description: { en: 'Healthcare providers, pharmaceuticals, biotechnology, and medical devices.', es: 'Directivos para hospitales, farmacéuticas, biotech y dispositivos médicos.' } },
              { icon: 'ShoppingBag', title: { en: 'RETAIL & CONSUMER', es: 'RETAIL Y CONSUMO' }, description: { en: 'Consumer goods, retail operations, e-commerce, and hospitality leadership.', es: 'Líderes para bienes de consumo, retail, e-commerce y hospitalidad.' } },
              { icon: 'Cpu', title: { en: 'TECHNOLOGY & TELECOM', es: 'TECNOLOGÍA Y TELECOM' }, description: { en: 'Software, hardware, telecommunications, and digital transformation executives.', es: 'Directivos para software, hardware, telecom y transformación digital.' } },
              { icon: 'Truck', title: { en: 'LOGISTICS & SUPPLY CHAIN', es: 'LOGÍSTICA Y SUPPLY CHAIN' }, description: { en: 'Transportation, warehousing, distribution, and supply chain leadership.', es: 'Líderes en transporte, almacenaje, distribución y cadena de suministro.' } },
              { icon: 'FlaskConical', title: { en: 'CHEMICALS & MATERIALS', es: 'QUÍMICA Y MATERIALES' }, description: { en: 'Chemical manufacturing, specialty materials, and industrial products.', es: 'Manufactura química, materiales especializados y productos industriales.' } },
              { icon: 'Utensils', title: { en: 'FOOD & BEVERAGE', es: 'ALIMENTOS Y BEBIDAS' }, description: { en: 'Food processing, beverage companies, and FMCG leadership.', es: 'Procesamiento de alimentos, bebidas y líderes en bienes de consumo.' } },
              { icon: 'HardHat', title: { en: 'CONSTRUCTION & REAL ESTATE', es: 'CONSTRUCCIÓN E INMOBILIARIO' }, description: { en: 'Construction, development, and real estate investment executives.', es: 'Ejecutivos en construcción, desarrollo e inversión inmobiliaria.' } },
              { icon: 'Clapperboard', title: { en: 'ENTERTAINMENT & HOSPITALITY', es: 'ENTRETENIMIENTO Y HOTELERÍA' }, description: { en: 'Media, entertainment, hotels, tourism, and leisure leadership.', es: 'Líderes en medios, entretenimiento, hoteles, turismo y ocio.' } }
            ]
          },

    processSteps: {
      title: { en: 'Our Proven 9-Step Executive Search Process', es: 'Nuestro Proceso de 9 Pasos que Garantiza Resultados' },
      subtitle: { en: 'A rigorous, data-driven methodology that delivers exceptional results in 4 weeks', es: 'Una metodología probada que encuentra al líder ideal en solo 4 semanas' },
      steps: [
        { title: { en: 'NEEDS ASSESSMENT & DISCOVERY', es: 'DIAGNÓSTICO ESTRATÉGICO' }, description: { en: 'Deep dive into organizational culture, business strategy, and leadership requirements to define success criteria.', es: 'Entendemos tu cultura, estrategia y los retos específicos del puesto para definir el perfil ideal.' } },
        { title: { en: 'SUCCESS PROFILE DEFINITION', es: 'PERFIL DEL CANDIDATO IDEAL' }, description: { en: 'Collaborate to identify critical competencies, experience requirements, and cultural fit factors for the ideal candidate.', es: 'Definimos competencias clave, experiencia necesaria y factores de compatibilidad cultural.' } },
        { title: { en: 'PROFILE VALIDATION & STRATEGY', es: 'ESTRATEGIA DE BÚSQUEDA' }, description: { en: 'Refine search parameters and develop comprehensive sourcing strategy across multiple channels and geographies.', es: 'Diseñamos un plan de atracción en múltiples canales y geografías para maximizar opciones.' } },
        { title: { en: 'MARKET RESEARCH & MAPPING', es: 'MAPEO DE MERCADO' }, description: { en: 'Identify target companies, competitive landscape analysis, and map executive talent pools in relevant sectors.', es: 'Identificamos empresas objetivo y mapeamos el talento ejecutivo disponible en tu sector.' } },
        { title: { en: 'CANDIDATE IDENTIFICATION & OUTREACH', es: 'CONTACTO CON CANDIDATOS' }, description: { en: 'Proactive sourcing through our global network of 1,000+ professionals and proprietary executive databases.', es: 'Búsqueda activa en nuestra red de +1,000 profesionales y bases de datos exclusivas.' } },
        { title: { en: 'RIGOROUS ASSESSMENT & SCREENING', es: 'EVALUACIÓN EXHAUSTIVA' }, description: { en: 'Multi-stage evaluation including competency interviews, reference checks, and culture fit assessments.', es: 'Entrevistas por competencias, verificación de referencias y evaluación de compatibilidad cultural.' } },
        { title: { en: 'FINALIST PRESENTATION & INTERVIEWS', es: 'PRESENTACIÓN DE FINALISTAS' }, description: { en: 'Present top 3-5 qualified candidates with detailed profiles, assessments, and interview coordination support.', es: 'Te presentamos 3-5 candidatos excepcionales con perfiles detallados y coordinamos las entrevistas.' } },
        { title: { en: 'OFFER NEGOTIATION & ONBOARDING', es: 'NEGOCIACIÓN E INCORPORACIÓN' }, description: { en: 'Support throughout offer negotiation, contract finalization, and smooth transition planning.', es: 'Te acompañamos en la negociación, cierre de contrato y plan de integración.' } },
        { title: { en: 'QUALITY ASSURANCE & FOLLOW-UP', es: 'SEGUIMIENTO Y GARANTÍA' }, description: { en: 'Post-placement support to ensure successful integration and long-term performance alignment.', es: 'Seguimiento post-incorporación para asegurar una integración exitosa y resultados a largo plazo.' } }
      ]
    },

    finalCTA: {
      title: { en: 'Ready to Find Your Next Executive Leader?', es: '¿Buscas al Líder que Transforme tu Empresa?' },
      description: {
        en: "Let's discuss your leadership needs and how we can help you secure transformational talent.",
        es: 'Platiquemos sobre tus retos de liderazgo y cómo podemos ayudarte a encontrar al ejecutivo ideal.'
      },
      ctaPrimary: { en: 'Contact Us', es: 'Habla con un Experto' },
      ctaSecondary: { en: 'Schedule a Call', es: 'Agenda una Llamada' }
    }
  };

  return (
    <>
      <Helmet>
        <title>{language === 'es' ? 'Shore - Búsqueda de Ejecutivos' : 'Shore - Executive Search'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Búsqueda de Ejecutivos' : 'Shore - Executive Search'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Búsqueda de Ejecutivos' : 'Shore - Executive Search'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>
      <SolutionTemplate 
        solutionData={solutionData}
        overrides={overrides}
        products={products}
        themeColor="blue"
      />
    </>
  );
}