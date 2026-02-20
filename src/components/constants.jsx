/**
 * =============================================================================
 * AI INSTRUCTION COMMENTS
 * =============================================================================
 * 
 * IMPORTANT: When making changes to colors, animations, or timing values:
 * 1. ALWAYS update these constants instead of hard-coding values in components
 * 2. If asked to "change X color to Y", update SERVICE_COLORS here
 * 3. If asked to "make animations faster/slower", update ANIMATION_CONFIG here
 * 4. Search for existing constants before creating new hard-coded values
 * 
 * Example requests and where to make changes:
 * - "Change assessment to green" → Update SERVICE_COLORS.assessment
 * - "Make hover animations faster" → Update ANIMATION_CONFIG.duration.fast
 * - "Change the outplacement color" → Update SERVICE_COLORS.careerTransition
 * 
 * =============================================================================
 */

// Feature flags for navigation components
export const ENABLE_SOLUTIONS_MEGAMENU = true;

// =============================================================================
// SERVICE COLORS
// =============================================================================
// Each service has a primary color used for accents, icons, and highlights
// EXTRACTED FROM: components/home/HeroSection.jsx - keep in sync!
export const SERVICE_COLORS = {
  acquisitionSearch: {
    primary: '#F59E0B',    // Amber-500
    light: '#FEF3C7',      // Amber-100
    dark: '#EA580C',       // Orange-600
    gradient: 'from-amber-500 to-orange-600',
  },
  assessment: {
    primary: '#3B82F6',    // Blue-500
    light: '#DBEAFE',      // Blue-100
    dark: '#4F46E5',       // Indigo-600
    gradient: 'from-blue-500 to-indigo-600',
  },
  leadershipDevelopment: {
    primary: '#8B5CF6',    // Violet-500
    light: '#EDE9FE',      // Violet-100
    dark: '#9333EA',       // Purple-600
    gradient: 'from-violet-500 to-purple-600',
  },
  careerTransition: {
    primary: '#14B8A6',    // Teal-500 (Outplacement)
    light: '#CCFBF1',      // Teal-100
    dark: '#0891B2',       // Cyan-600
    gradient: 'from-teal-500 to-cyan-600',
  },
  workforceSolutions: {
    primary: '#10B981',    // Emerald-500
    light: '#D1FAE5',      // Emerald-100
    dark: '#16A34A',       // Green-600
    gradient: 'from-emerald-500 to-green-600',
  },
  organizationalTransformation: {
    primary: '#F43F5E',    // Rose-500
    light: '#FFE4E6',      // Rose-100
    dark: '#EC4899',       // Pink-600
    gradient: 'from-rose-500 to-pink-600',
  },
};

// =============================================================================
// ANIMATION CONFIGURATION
// =============================================================================
export const ANIMATION_CONFIG = {
  duration: {
    instant: 0.1,
    fast: 0.2,
    normal: 0.3,
    slow: 0.5,
    slower: 0.7,
  },
  delay: {
    none: 0,
    short: 0.1,
    medium: 0.2,
    long: 0.4,
  },
  easing: {
    default: 'ease-out',
    smooth: 'ease-in-out',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  },
};

// =============================================================================
// TIMING CONSTANTS
// =============================================================================
export const TIMING = {
  debounce: 300,           // ms - for search inputs, resize handlers
  throttle: 100,           // ms - for scroll handlers
  toastDuration: 4000,     // ms - how long toasts stay visible
  menuHoverDelay: 150,     // ms - delay before dropdown menus open/close
  transitionDelay: 50,     // ms - stagger delay for list animations
};

// =============================================================================
// SERVICE PAGE TEMPLATE SYSTEM
// =============================================================================
/**
 * AI INSTRUCTIONS:
 * ----------------
 * This config enables creating new service pages by just adding data.
 * When asked to create a new service page:
 * 1. Add a new entry to SERVICE_PAGES with all required sections
 * 2. Use ServicePageTemplate component to render (or create if doesn't exist)
 * 3. All content should be bilingual (en/es)
 * 
 * When asked to modify service page content:
 * 1. Find the service in SERVICE_PAGES by id
 * 2. Update the relevant section data
 * 3. Changes will automatically reflect in the rendered page
 * 
 * When asked to add/remove sections:
 * 1. Add section type to SERVICE_PAGE_SECTIONS if new
 * 2. Toggle in enabledSections array for specific service
 */

// Available section types for service pages
export const SERVICE_PAGE_SECTIONS = {
  // Core sections (commonly used)
  HERO: 'hero',
  STATS: 'stats',
  TRUSTED_BY: 'trustedBy',
  WHY_CHOOSE: 'whyChoose',
  SOLUTIONS: 'solutions',
  PATHWAYS: 'pathways',
  COMPARISON: 'comparison',
  PLATFORM: 'platform',
  QUOTE: 'quote',
  TESTIMONIALS: 'testimonials',
  CONTACT: 'contact',
  FAQ: 'faq',
  
  // Optional sections (can be toggled per service)
  METHODOLOGY: 'methodology',
  PROCESS_TIMELINE: 'processTimeline',
  VIDEO: 'video',
  ROI_CALCULATOR: 'roiCalculator',
  RESOURCES: 'resources',
  LIVE_CHAT: 'liveChat',
  WHATSAPP: 'whatsapp',
};

// Icon mapping for use in service pages (import from lucide-react)
export const SERVICE_PAGE_ICONS = {
  Shield: 'Shield',
  Users: 'Users',
  TrendingUp: 'TrendingUp',
  Award: 'Award',
  Cpu: 'Cpu',
  Briefcase: 'Briefcase',
  Lightbulb: 'Lightbulb',
  Umbrella: 'Umbrella',
  Target: 'Target',
  FileText: 'FileText',
  GraduationCap: 'GraduationCap',
  Crosshair: 'Crosshair',
  MessageCircle: 'MessageCircle',
  Star: 'Star',
  Quote: 'Quote',
  Phone: 'Phone',
  Mail: 'Mail',
  Check: 'Check',
};

// Service page configurations
export const SERVICE_PAGES = {
  // =========================================================================
  // OUTPLACEMENT / CAREER TRANSITION
  // =========================================================================
  outplacement: {
    id: 'outplacement',
    slug: '/careertransition',
    pageName: 'CareerTransition',
    themeColor: SERVICE_COLORS.careerTransition,
    
    // Hero Section
    hero: {
      titleEN: 'Career Transition & Outplacement',
      titleES: 'Transición de Carrera y Outplacement',
      subtitleEN: 'Dignified transitions that protect your brand and empower your people to thrive in their next chapter.',
      subtitleES: 'Transiciones dignas que protegen tu marca y empoderan a tu gente para prosperar en su próximo capítulo.',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2940&auto=format&fit=crop',
      buttons: [
        { textEN: 'Learn More', textES: 'Más Información', variant: 'outline', scrollTo: 'services' },
        { textEN: 'Get Started', textES: 'Comenzar', variant: 'primary', scrollTo: 'contact-form' }
      ]
    },
    
    // Stats/Trust Metrics
    stats: [
      { value: 93, suffix: '%', labelEN: 'Success Rate', labelES: 'Tasa de Éxito', sublabelEN: 'Placement in less than 90 days', sublabelES: 'Colocación en menos de 90 días' },
      { value: 500, suffix: '+', labelEN: 'Exclusive Employer Network', labelES: 'Red Exclusiva de Empleadores' },
      { value: 40, suffix: '%', labelEN: 'Increased Competitiveness', labelES: 'Mayor Competitividad', sublabelEN: 'Higher selection rates', sublabelES: 'Mayores tasas de selección' },
      { value: 6, suffix: 'M+', labelEN: 'Professionals Supported', labelES: 'Profesionales Apoyados', sublabelEN: 'Globally', sublabelES: 'Globalmente' }
    ],
    
    // Client Logos
    trustedBy: {
      titleEN: 'Trusted by Leading Organizations',
      titleES: 'Organizaciones Líderes Confían en Nosotros',
      logos: ['Company 1', 'Company 2', 'Company 3', 'Company 4', 'Company 5', 'Company 6']
    },
    
    // Why Choose Section
    whyChoose: {
      titleEN: 'Why Choose Our Outplacement Services',
      titleES: 'Por Qué Elegir Nuestros Servicios de Outplacement',
      benefits: [
        { icon: 'Shield', titleEN: 'Protect Your Brand', titleES: 'Protege Tu Marca', descEN: 'Maintain positive employer reputation and reduce legal risks during transitions.', descES: 'Mantén una reputación positiva como empleador y reduce riesgos legales durante las transiciones.' },
        { icon: 'Users', titleEN: 'Support Your People', titleES: 'Apoya a Tu Gente', descEN: 'Employees land faster with expert coaching and personalized support.', descES: 'Los empleados consiguen trabajo más rápido con coaching experto y apoyo personalizado.' },
        { icon: 'TrendingUp', titleEN: 'Boost Morale', titleES: 'Mejora la Moral', descEN: 'Remaining employees feel secure knowing the company cares for departing colleagues.', descES: 'Los empleados restantes se sienten seguros sabiendo que la empresa cuida a los colegas que parten.' },
        { icon: 'Award', titleEN: 'Proven Methodology', titleES: 'Metodología Probada', descEN: '60+ years of experience with proprietary tools and global network access.', descES: '60+ años de experiencia con herramientas propietarias y acceso a red global.' },
        { icon: 'Cpu', titleEN: 'AI-Powered Platform', titleES: 'Plataforma con IA', descEN: 'Shore Career Hub integrates AI tools for resume building, skills development, job matching, and career coaching - all in one seamless ecosystem.', descES: 'Shore Career Hub integra herramientas de IA para creación de CV, desarrollo de habilidades, matching de empleos y coaching de carrera - todo en un ecosistema integrado.' }
      ]
    },
    
    // Solutions/Programs
    solutions: {
      titleEN: 'Outplacement Solutions for Every Level',
      titleES: 'Soluciones de Outplacement para Cada Nivel',
      subtitleEN: 'Tailored programs for every level of your organization',
      subtitleES: 'Programas adaptados para cada nivel de tu organización',
      programs: [
        {
          titleEN: 'Executive Outplacement',
          titleES: 'Outplacement Ejecutivo',
          categoryEN: 'Career Mastery',
          categoryES: 'Dominio de Carrera',
          descEN: 'Personalized 1-on-1 support for C-suite and senior leaders.',
          descES: 'Apoyo personalizado 1 a 1 para C-suite y líderes senior.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/4d0088f43_image.png',
          featuresEN: ['Unlimited 1-on-1 coaching sessions', 'C-suite network access', 'Confidential search process'],
          featuresES: ['Sesiones ilimitadas de coaching 1 a 1', 'Acceso a red C-suite', 'Proceso de búsqueda confidencial']
        },
        {
          titleEN: 'Individual Outplacement',
          titleES: 'Outplacement Individual',
          categoryEN: 'Personal Growth',
          categoryES: 'Crecimiento Personal',
          descEN: 'Tailored career transition support for professionals at all levels exiting the organization.',
          descES: 'Apoyo personalizado de transición de carrera para profesionales de todos los niveles que salen de la organización.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/cffa1f745_unnamed.jpg',
          featuresEN: ['Dedicated career coach', 'Personalized support plan', 'Flexible engagement model'],
          featuresES: ['Coach de carrera dedicado', 'Plan de apoyo personalizado', 'Modelo de compromiso flexible']
        },
        {
          titleEN: 'Group Outplacement',
          titleES: 'Outplacement Grupal',
          categoryEN: 'Career Mastery',
          categoryES: 'Dominio de Carrera',
          descEN: 'Scalable programs for workforce restructuring and mass career transitions.',
          descES: 'Programas escalables para reestructuración de personal y transiciones de carrera masivas.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/872c5e376_image.png',
          featuresEN: ['Group workshops & webinars', 'Peer support community', 'Scalable for large teams'],
          featuresES: ['Talleres y webinars grupales', 'Comunidad de apoyo entre pares', 'Escalable para equipos grandes']
        }
      ],
      supportNoteEN: 'All programs include 90-day post-placement support',
      supportNoteES: 'Todos los programas incluyen 90 días de apoyo post-colocación'
    },
    
    // Career Pathways
    pathways: {
      titleEN: 'Four Career Pathways',
      titleES: 'Cuatro Caminos Profesionales',
      subtitleEN: 'We support every professional transition - wherever your next chapter leads',
      subtitleES: 'Apoyamos cada transición profesional - donde sea que te lleve tu próximo capítulo',
      options: [
        { icon: 'Briefcase', color: 'blue', titleEN: 'Job Placement & Advancement', titleES: 'Colocación y Avance Laboral', descEN: 'Find your next role with confidence. 93% success in under 90 days.', descES: 'Encuentra tu próximo rol con confianza. 93% de éxito en menos de 90 días.' },
        { icon: 'Lightbulb', color: 'amber', titleEN: 'Entrepreneurship & Consulting', titleES: 'Emprendimiento y Consultoría', descEN: 'Launch your venture or consulting practice with expert guidance.', descES: 'Lanza tu emprendimiento o consultoría con orientación experta.' },
        { icon: 'Umbrella', color: 'teal', titleEN: 'Retirement Planning', titleES: 'Planificación de Retiro', descEN: 'Design your next life chapter with financial planning.', descES: 'Diseña tu próximo capítulo con planificación financiera.' },
        { icon: 'Target', color: 'purple', titleEN: 'Board & Advisory', titleES: 'Consejos Directivos y Roles Asesores', descEN: 'Position yourself on boards and advisory committees.', descES: 'Posiciónate en juntas directivas y comités asesores.' }
      ]
    },
    
    // Comparison Table
    comparison: {
      titleEN: 'Compare Our Programs',
      titleES: 'Compara Nuestros Programas',
      subtitleEN: "Find the right solution for your organization's needs",
      subtitleES: 'Encuentra la solución adecuada para las necesidades de tu organización',
      programs: [
        {
          titleEN: 'Executive Outplacement',
          titleES: 'Outplacement Ejecutivo',
          popular: false,
          color: 'blue',
          features: {
            bestForEN: 'C-Suite & Senior Leaders', bestForES: 'C-Suite y Líderes Senior',
            coachingEN: 'Unlimited 1-on-1', coachingES: 'Ilimitado 1 a 1',
            durationEN: '12-24 months', durationES: '12-24 meses',
            resourcesEN: 'Premium Suite', resourcesES: 'Suite Premium',
            jobSearchEN: 'Executive Network', jobSearchES: 'Red Ejecutiva',
            technologyEN: 'Full Access + Concierge', technologyES: 'Acceso Total + Concierge'
          }
        },
        {
          titleEN: 'Individual Outplacement',
          titleES: 'Outplacement Individual',
          popular: true,
          color: 'teal',
          features: {
            bestForEN: 'All Professional Levels', bestForES: 'Todos los Niveles Profesionales',
            coachingEN: 'Dedicated Coach', coachingES: 'Coach Dedicado',
            durationEN: '6-12 months', durationES: '6-12 meses',
            resourcesEN: 'Full Access', resourcesES: 'Acceso Completo',
            jobSearchEN: 'Personalized Strategy', jobSearchES: 'Estrategia Personalizada',
            technologyEN: 'Full Access', technologyES: 'Acceso Completo'
          }
        },
        {
          titleEN: 'Group Outplacement',
          titleES: 'Outplacement Grupal',
          popular: false,
          color: 'amber',
          features: {
            bestForEN: 'Large-Scale Transitions', bestForES: 'Transiciones a Gran Escala',
            coachingEN: 'Group Sessions + Individual', coachingES: 'Sesiones Grupales + Individual',
            durationEN: '3-6 months', durationES: '3-6 meses',
            resourcesEN: 'Essential Tools', resourcesES: 'Herramientas Esenciales',
            jobSearchEN: 'Structured Program', jobSearchES: 'Programa Estructurado',
            technologyEN: 'Core Platform', technologyES: 'Plataforma Principal'
          }
        }
      ]
    },
    
    // Platform/Technology Section
    platform: {
      titleEN: 'The Shore Career Hub Ecosystem',
      titleES: 'El Ecosistema Shore Career Hub',
      subtitleEN: 'Where technology meets human expertise to power your career transformation',
      subtitleES: 'Donde la tecnología se encuentra con la experiencia humana para impulsar tu transformación profesional',
      features: [
        { icon: 'FileText', color: 'from-blue-500 to-cyan-500', titleEN: 'AI Resume Builder', titleES: 'Constructor de CV con IA', descEN: 'Create ATS-optimized resumes with AI-powered suggestions and executive storytelling frameworks', descES: 'Crea currículums optimizados para ATS con sugerencias de IA y marcos de narrativa ejecutiva' },
        { icon: 'GraduationCap', color: 'from-violet-500 to-purple-500', titleEN: 'Skills Development (LMS)', titleES: 'Desarrollo de Habilidades (LMS)', descEN: 'Access curated courses from IBM SkillsBuild, Google, Coursera, and executive programs from top business schools', descES: 'Accede a cursos selectos de IBM SkillsBuild, Google, Coursera y programas ejecutivos de las mejores escuelas de negocios' },
        { icon: 'Crosshair', color: 'from-teal-500 to-emerald-500', titleEN: 'Job Matching Engine', titleES: 'Motor de Matching de Empleos', descEN: 'Connect with real opportunities through our national and international job database, updated daily', descES: 'Conéctate con oportunidades reales a través de nuestra base de datos nacional e internacional, actualizada diariamente' },
        { icon: 'MessageCircle', color: 'from-amber-500 to-orange-500', titleEN: 'Career Concierge', titleES: 'Concierge de Carrera', descEN: 'On-demand access to certified coaches whenever you need guidance - available via WhatsApp, email, or video', descES: 'Acceso bajo demanda a coaches certificados cuando necesites orientación - disponible por WhatsApp, email o video' }
      ],
      ctaEN: 'Explore the Platform',
      ctaES: 'Explorar la Plataforma'
    },
    
    // Quote Banner
    quote: {
      textEN: 'Every transition is an opportunity for growth',
      textES: 'Cada transición es una oportunidad de crecimiento',
      image: 'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?q=80&w=2940&auto=format&fit=crop'
    },
    
    // Testimonials
    testimonials: {
      titleEN: 'What Our Clients Say',
      titleES: 'Lo Que Dicen Nuestros Clientes',
      items: [
        { quoteEN: "Shore Group helped us navigate a complex restructuring with professionalism and care. Our employees felt supported throughout the transition.", quoteES: "Shore Group nos ayudó a navegar una reestructuración compleja con profesionalismo y cuidado. Nuestros empleados se sintieron apoyados durante toda la transición.", authorEN: 'HR Director', authorES: 'Director de RH', companyEN: 'Manufacturing Company', companyES: 'Empresa Manufacturera', rating: 5 },
        { quoteEN: "The outplacement program exceeded our expectations. 95% of participants found new positions within 90 days.", quoteES: "El programa de outplacement superó nuestras expectativas. El 95% de los participantes encontraron nuevas posiciones en 90 días.", authorEN: 'CHRO', authorES: 'CHRO', companyEN: 'Technology Firm', companyES: 'Empresa de Tecnología', rating: 5 }
      ]
    },
    
    // Contact Form
    contact: {
      titleEN: 'Request a Consultation',
      titleES: 'Solicitar una Consulta',
      subtitleEN: "Tell us about your transition needs and we'll create a customized solution.",
      subtitleES: 'Cuéntanos sobre tus necesidades de transición y crearemos una solución personalizada.',
      preferToTalkEN: 'Prefer to Talk?',
      preferToTalkES: '¿Prefieres Hablar?',
      submitEN: 'Submit Request',
      submitES: 'Enviar Solicitud',
      responseTimeEN: 'We respond within 24 hours',
      responseTimeES: 'Respondemos en 24 horas',
      phone: '+1 (555) 123-4567',
      email: 'outplacement@theshoregroup.com',
      image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/d4f1ad1bf_image.png'
    },
    
    // FAQ
    faq: {
      titleEN: 'Frequently Asked Questions',
      titleES: 'Preguntas Frecuentes',
      items: [
        { qEN: 'How long does the outplacement program last?', qES: '¿Cuánto dura el programa de outplacement?', aEN: 'Program duration varies by level: Executive (12-24 months), Individual (6-12 months), and Group (3-6 months). All include 90-day post-placement support.', aES: 'La duración del programa varía por nivel: Ejecutivo (12-24 meses), Individual (6-12 meses) y Grupal (3-6 meses). Todos incluyen 90 días de apoyo post-colocación.' },
        { qEN: 'What is included in the Shore Career Hub platform?', qES: '¿Qué incluye la plataforma Shore Career Hub?', aEN: 'Full access to AI resume builder, LMS courses, job matching engine, and Career Concierge on-demand coaching.', aES: 'Acceso completo al constructor de CV con IA, cursos LMS, motor de matching de empleos y coaching bajo demanda de Career Concierge.' },
        { qEN: 'Do you offer bilingual services?', qES: '¿Ofrecen servicios bilingües?', aEN: 'Yes, all our programs are available in English and Spanish with culturally-adapted content for Mexico and Latin America.', aES: 'Sí, todos nuestros programas están disponibles en inglés y español con contenido culturalmente adaptado para México y Latinoamérica.' },
        { qEN: 'How do you measure success?', qES: '¿Cómo miden el éxito?', aEN: 'We track placement rates, time-to-placement, participant satisfaction, and 90-day retention in new roles.', aES: 'Medimos tasas de colocación, tiempo de colocación, satisfacción de participantes y retención de 90 días en nuevos roles.' }
      ]
    },
    
    // Enabled sections for this service
    enabledSections: [
      SERVICE_PAGE_SECTIONS.HERO,
      SERVICE_PAGE_SECTIONS.STATS,
      SERVICE_PAGE_SECTIONS.TRUSTED_BY,
      SERVICE_PAGE_SECTIONS.WHY_CHOOSE,
      SERVICE_PAGE_SECTIONS.SOLUTIONS,
      SERVICE_PAGE_SECTIONS.PATHWAYS,
      SERVICE_PAGE_SECTIONS.COMPARISON,
      SERVICE_PAGE_SECTIONS.PLATFORM,
      SERVICE_PAGE_SECTIONS.QUOTE,
      SERVICE_PAGE_SECTIONS.TESTIMONIALS,
      SERVICE_PAGE_SECTIONS.CONTACT,
      SERVICE_PAGE_SECTIONS.FAQ,
    ],
  },

  // =========================================================================
  // TALENT ACQUISITION (Template for future implementation)
  // =========================================================================
  talentAcquisition: {
    id: 'talentAcquisition',
    slug: '/acquisition-search',
    pageName: 'AcquisitionSearch',
    themeColor: SERVICE_COLORS.acquisitionSearch,
    
    hero: {
      titleEN: 'Talent Acquisition & Search',
      titleES: 'Adquisición de Talento y Búsqueda',
      subtitleEN: 'Find exceptional talent that drives business growth and transformation.',
      subtitleES: 'Encuentra talento excepcional que impulsa el crecimiento y la transformación del negocio.',
      image: '',
      buttons: []
    },
    
    // Add remaining sections following same structure as outplacement...
    enabledSections: [
      SERVICE_PAGE_SECTIONS.HERO,
      SERVICE_PAGE_SECTIONS.STATS,
      SERVICE_PAGE_SECTIONS.WHY_CHOOSE,
      SERVICE_PAGE_SECTIONS.SOLUTIONS,
      SERVICE_PAGE_SECTIONS.CONTACT,
    ],
  },
};

// Helper function to get service page config by id
export const getServicePageConfig = (serviceId) => {
  return SERVICE_PAGES[serviceId] || null;
};

// Helper function to check if a section is enabled for a service
export const isSectionEnabled = (serviceId, sectionType) => {
  const config = SERVICE_PAGES[serviceId];
  if (!config) return false;
  return config.enabledSections.includes(sectionType);
};