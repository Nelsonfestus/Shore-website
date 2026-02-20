
export const SITE_SOLUTIONS = [
  {
    id: 'acquisition-search',
    name: { en: 'Talent Acquisition & Search', es: 'Adquisición de Talento y Búsqueda' },
    description: {
      en: 'Find and secure top talent through executive search, professional recruitment, and strategic talent mapping',
      es: 'Encuentra y asegura talento de alto nivel mediante búsqueda ejecutiva, reclutamiento profesional y mapeo estratégico de talento'
    },
    route: 'AcquisitionSearch',
    themeColor: 'amber',
    iconKey: 'Target',
    hero: {
      badge: { en: 'Talent Acquisition & Search', es: 'Adquisición de Talento y Búsqueda' },
      title: { en: 'Executive Search', es: 'Búsqueda Ejecutiva' },
      subhead: { en: 'C-Suite & Senior Leadership Placement', es: 'Colocación de C-Suite y Liderazgo Senior' },
      description: {
        en: 'Finding and placing transformative leaders who drive organizational success. Our executive search practice combines global reach with deep local market intelligence to identify and secure exceptional talent for mission-critical roles.',
        es: 'Identificar y colocar líderes transformadores que impulsan el éxito organizacional. Nuestra práctica de búsqueda ejecutiva combina alcance global con profunda inteligencia de mercado local para identificar y asegurar talento excepcional para roles de misión crítica.'
      },
      ctas: [
        {
          label: { en: 'Start a Conversation', es: 'Iniciar una Conversación' },
          intent: 'contact'
        }
      ]
    },
    stats: [
      {
        value: { en: '40K+', es: '40K+' },
        label: { en: 'Executives Placed', es: 'Ejecutivos Colocados' },
        caption: { en: 'Con retention rate above 95%', es: 'Con índice de permanencia superior al 95%' }
      },
      {
        value: { en: '+1K', es: '+1K' },
        label: { en: 'Team Members', es: 'Colaboradores' },
        caption: { en: 'More than 1,000 professionals', es: 'Más de 1,000 profesionales' }
      },
      {
        value: { en: '32+', es: '32+' },
        label: { en: 'Countries', es: 'Países' },
        caption: { en: 'Global reach, local expertise', es: 'Alcance global, expertise local' }
      },
      {
        value: { en: '+60', es: '+60' },
        label: { en: 'Years of Experience', es: 'Años de Experiencia' },
        caption: { en: 'Global experience', es: 'Experiencia global' }
      }
    ],
    benefits: [
      { iconKey: 'TrendingUp', label: { en: 'Increases organizational performance through transformative leadership', es: 'Incrementa el desempeño organizacional mediante liderazgo transformador' } },
      { iconKey: 'Target', label: { en: 'Optimizes hiring by attracting elite talent aligned with corporate culture', es: 'Optimiza la contratación atrayendo talento élite alineado con la cultura corporativa' } },
      { iconKey: 'CheckCircle', label: { en: 'Maximizes operational efficiency with leaders who deliver measurable impact', es: 'Maximiza la eficiencia operativa con líderes que entregan impacto medible' } },
      { iconKey: 'Shield', label: { en: 'Minimizes risk and costs with rigorous assessment and proven retention', es: 'Minimiza el riesgo y los costos con evaluación rigurosa y retención comprobada' } }
    ],
    products: [
      {
        id: 'executive-search',
        name: { en: 'Executive Search', es: 'Búsqueda Ejecutiva' },
        description: {
          en: 'C-Suite, board members, and senior leadership placements',
          es: 'Colocaciones de C-Suite, miembros de junta y liderazgo senior'
        },
        route: 'ExecutiveSearch',
        anchor: 'executive-search',
        subProducts: [
          {
            id: 'c-suite-search',
            name: { en: 'C-Suite Search', es: 'Búsqueda C-Suite' },
            description: {
              en: 'CEO, CFO, COO, and other C-level executive placements',
              es: 'Colocaciones de CEO, CFO, COO y otros ejecutivos de nivel C'
            },
            route: 'ExecutiveSearchCSuite',
            anchor: 'c-suite-search'
          },
          {
            id: 'senior-leadership',
            name: { en: 'Senior Leadership Search', es: 'Búsqueda de Liderazgo Senior' },
            description: {
              en: 'VP and Director level leadership placements',
              es: 'Colocaciones de liderazgo nivel VP y Director'
            },
            route: 'ExecutiveSearchSeniorLeadership',
            anchor: 'senior-leadership'
          },
          {
            id: 'board-solutions',
            name: { en: 'Board Solutions', es: 'Soluciones de Junta' },
            description: {
              en: 'Board member recruitment and advisory services',
              es: 'Reclutamiento de miembros de junta y servicios de asesoría'
            },
            route: 'ExecutiveSearchBoardSolutions',
            anchor: 'board-solutions'
          },
          {
            id: 'interim-management',
            name: { en: 'Interim Management', es: 'Gestión Interina' },
            description: {
              en: 'Temporary executive leadership for critical transitions',
              es: 'Liderazgo ejecutivo temporal para transiciones críticas'
            },
            route: 'ExecutiveSearchInterim',
            anchor: 'interim-management'
          },
          {
            id: 'talent-mapping',
            name: { en: 'Talent Mapping', es: 'Mapeo de Talento' },
            description: {
              en: 'Market intelligence and competitive talent analysis',
              es: 'Inteligencia de mercado y análisis competitivo de talento'
            },
            route: 'ExecutiveSearchTalentMapping',
            anchor: 'talent-mapping'
          }
        ]
      },
      {
        id: 'professional-recruitment',
        name: { en: 'Professional Recruitment', es: 'Reclutamiento Profesional' },
        description: {
          en: 'Specialized recruitment for mid-level professionals and technical experts',
          es: 'Reclutamiento especializado para profesionales de nivel medio y expertos técnicos'
        },
        route: 'AcquisitionSearchProfessionalRecruitment',
        anchor: 'professional-recruitment'
      },
      {
        id: 'interim-management',
        name: { en: 'Interim Management', es: 'Gestión Interina' },
        description: {
          en: 'Rapid deployment of experienced executives for critical transitions, turnarounds, and special projects',
          es: 'Despliegue rápido de ejecutivos experimentados para transiciones críticas, reestructuras y proyectos especiales'
        },
        route: 'ExecutiveSearchInterim',
        anchor: 'interim-management'
      },
      {
        id: 'talent-mapping',
        name: { en: 'Talent Mapping & Market Intelligence', es: 'Mapeo de Talento e Inteligencia de Mercado' },
        description: {
          en: 'Strategic market analysis and competitive intelligence to inform talent acquisition and succession planning',
          es: 'Análisis estratégico de mercado e inteligencia competitiva para informar la adquisición de talento y planificación de sucesión'
        },
        route: 'ExecutiveSearchTalentMapping',
        anchor: 'talent-mapping'
      }
    ]
  },
  {
    id: 'talent-assessment',
    name: { en: 'Leadership & Talent Assessment', es: 'Evaluación de Liderazgo y Talento' },
    description: {
      en: 'Evidence-based insights to select, develop, and plan succession with confidence',
      es: 'Insights basados en evidencia para selección, desarrollo y sucesión con confianza'
    },
    route: 'Assessment',
    themeColor: 'purple',
    iconKey: 'ClipboardCheck',
    hero: {
      badge: { en: 'Leadership & Talent Assessment', es: 'Evaluación de Liderazgo y Talento' },
      title: { en: 'Talent Assessment', es: 'Evaluación de Talento' },
      subtitle: { en: 'Evidence-Based Leadership Intelligence', es: 'Inteligencia de Liderazgo Basada en Evidencia' },
      description: {
        en: 'Comprehensive assessment solutions combining psychometric science, behavioral analysis, and business acumen to identify, develop, and deploy exceptional leadership talent.',
        es: 'Soluciones integrales de evaluación que combinan ciencia psicométrica, análisis conductual y perspicacia empresarial para identificar, desarrollar y desplegar talento de liderazgo excepcional.'
      },
      ctas: [
        {
          label: { en: 'Schedule Consultation', es: 'Agendar Consultoría' },
          intent: 'contact'
        }
      ]
    },
    stats: [
      {
        value: { en: '75%', es: '75%' },
        label: { en: 'Fortune 500 Companies', es: 'Empresas Fortune 500' },
        caption: { en: 'Trust our assessment solutions', es: 'Confían en nuestras soluciones de evaluación' }
      },
      {
        value: { en: '95%', es: '95%' },
        label: { en: 'Predictive Accuracy', es: 'Precisión Predictiva' },
        caption: { en: 'In leadership success forecasting', es: 'En predicción de éxito de liderazgo' }
      },
      {
        value: { en: '60+', es: '60+' },
        label: { en: 'Years of Experience', es: 'Años de Experiencia' },
        caption: { en: 'In executive assessment', es: 'En evaluación ejecutiva' }
      },
      {
        value: { en: '100K+', es: '100K+' },
        label: { en: 'Leaders Assessed', es: 'Líderes Evaluados' },
        caption: { en: 'Across all industries', es: 'En todas las industrias' }
      }
    ],
    benefits: [
      { iconKey: 'Target', label: { en: 'De-risks critical hiring and promotion decisions with validated assessments', es: 'Reduce riesgos en decisiones críticas de contratación y promoción con evaluaciones validadas' } },
      { iconKey: 'TrendingUp', label: { en: 'Accelerates leadership development with personalized insights and action plans', es: 'Acelera el desarrollo de liderazgo con insights personalizados y planes de acción' } },
      { iconKey: 'Users', label: { en: 'Strengthens succession pipelines through objective talent identification', es: 'Fortalece los pipelines de sucesión mediante identificación objetiva de talento' } },
      { iconKey: 'CheckCircle', label: { en: 'Improves team performance with data-driven role alignment', es: 'Mejora el desempeño del equipo con alineación de roles basada en datos' } }
    ],
    products: [
      {
        id: 'leadership-assessments',
        name: { en: 'Leadership Assessments', es: 'Evaluaciones de Liderazgo' },
        description: {
          en: 'Comprehensive multi-method evaluations for senior leaders and high-potential talent',
          es: 'Evaluaciones integrales multi-método para líderes senior y talento de alto potencial'
        },
        route: 'Assessment',
        anchor: 'leadership-assessments'
      },
      {
        id: 'assessment-centers',
        name: { en: 'Assessment Centers', es: 'Centros de Evaluación' },
        description: {
          en: 'Immersive simulation-based programs for selection, development, and succession',
          es: 'Programas inmersivos basados en simulación para selección, desarrollo y sucesión'
        },
        route: 'Assessment',
        anchor: 'assessment-centers'
      },
      {
        id: 'cognitive-personality',
        name: { en: 'Cognitive & Personality Evaluations', es: 'Evaluaciones Cognitivas y de Personalidad' },
        description: {
          en: 'Scientific psychometric testing for abilities, personality, and cultural fit',
          es: 'Pruebas psicométricas científicas para habilidades, personalidad y ajuste cultural'
        },
        route: 'Assessment',
        anchor: 'cognitive-personality'
      },
      {
        id: 'change-adaptation',
        name: { en: 'Change Adaptation Assessments', es: 'Evaluaciones Cognitivas y de Adaptación al Cambio' },
        description: {
          en: 'Measure agility, resilience, and capacity to lead through transformation',
          es: 'Mide agilidad, resiliencia y capacidad para liderar a través de la transformación'
        },
        route: 'Assessment',
        anchor: 'change-adaptation'
      }
    ]
  },
  {
    id: 'leadership-development',
    name: { en: 'Leadership Development', es: 'Desarrollo de Liderazgo' },
    description: {
      en: 'Leadership development programs and coaching to elevate organizational performance',
      es: 'Programas de desarrollo de liderazgo y coaching para elevar el desempeño organizacional'
    },
    route: 'LeadershipDevelopment',
    products: [
      {
        id: 'executive-coaching',
        name: { en: 'Executive Coaching', es: 'Coaching Ejecutivo' },
        description: { en: 'Personalized executive coaching', es: 'Coaching ejecutivo personalizado' },
        route: '#executive-coaching',
        anchor: 'executive-coaching',
        hasLanding: false,
        subProducts: []
      },
      {
        id: 'strategic-onboarding',
        name: { en: 'Strategic Onboarding', es: 'Integración Estratégica' },
        description: { en: 'Strategic onboarding programs', es: 'Programas de integración estratégica' },
        route: '#strategic-onboarding',
        anchor: 'strategic-onboarding',
        hasLanding: false,
        subProducts: []
      },
      {
        id: 'change-management',
        name: { en: 'Change Management', es: 'Gestión del Cambio' },
        description: { en: 'Change management solutions', es: 'Soluciones de gestión del cambio' },
        route: '#change-management',
        anchor: 'change-management',
        hasLanding: false,
        subProducts: []
      },
      {
        id: 'shore-university',
        name: { en: 'Shore University (LMS)', es: 'Shore University (LMS)' },
        description: { en: 'Learning management system', es: 'Sistema de gestión del aprendizaje' },
        route: '#shore-university',
        anchor: 'shore-university',
        hasLanding: false,
        subProducts: []
      }
    ]
  },
  {
    id: 'transition',
    name: { en: 'Career Transition & Mobility', es: 'Transición y Movilidad de Carrera' },
    description: {
      en: 'Outplacement and career transition services',
      es: 'Servicios de outplacement y transición de carrera'
    },
    route: 'CareerTransition',
    products: [
      {
        id: 'executive-outplacement',
        name: { en: 'Executive Outplacement', es: 'Outplacement Ejecutivo' },
        description: { en: 'For C-suite & senior leaders', es: 'Para C-suite y líderes senior' }
      },
      {
        id: 'professional-outplacement',
        name: { en: 'Professional & Manager Outplacement', es: 'Outplacement Profesional y Gerencial' },
        description: { en: 'For mid-level professionals', es: 'Para profesionales de nivel medio' }
      },
      {
        id: 'group-outplacement',
        name: { en: 'Group Outplacement Programs', es: 'Programas de Outplacement Grupal' },
        description: { en: 'For workforce transitions', es: 'Para transiciones de fuerza laboral' }
      }
    ]
  },
  {
    id: 'workforce',
    name: { en: 'Workforce Solutions', es: 'Soluciones de Fuerza Laboral' },
    description: {
      en: 'RPO, MSP, and scalable workforce solutions',
      es: 'RPO, MSP y soluciones escalables de fuerza laboral'
    },
    route: 'WorkforceSolutions',
    products: [
      {
        id: 'rpo',
        name: { en: 'RPO', es: 'RPO' },
        description: { en: 'Recruitment process outsourcing', es: 'Externalización del proceso de reclutamiento' }
      },
      {
        id: 'msp',
        name: { en: 'MSP', es: 'MSP' },
        description: { en: 'Managed service provider', es: 'Proveedor de servicios gestionados' }
      },
      {
        id: 'project-based-hiring',
        name: { en: 'Project-Based Hiring', es: 'Contratación por Proyectos' },
        description: { en: 'On-demand project staffing', es: 'Personal para proyectos bajo demanda' }
      },
      {
        id: 'nearshoring-solutions',
        name: { en: 'Nearshoring Solutions', es: 'Soluciones de Nearshoring' },
        description: { en: 'Mexico nearshore operations', es: 'Operaciones nearshore en México' }
      },
      {
        id: 'contingent-workforce',
        name: { en: 'Contingent Workforce', es: 'Fuerza Laboral Contingente' },
        description: { en: 'Flexible workforce management', es: 'Gestión flexible de fuerza laboral' }
      }
    ]
  },
  {
    id: 'transformation',
    name: { en: 'Business & Organizational Transformation', es: 'Transformación Organizacional y del Negocio' },
    description: {
      en: 'Change management and organizational design',
      es: 'Gestión del cambio y diseño organizacional'
    },
    route: 'OrganizationalTransformation',
    products: [
      {
        id: 'org-design',
        name: { en: 'Org Design & Restructuring', es: 'Diseño y Reestructuración Org' },
        description: { en: 'Organizational design services', es: 'Servicios de diseño organizacional' }
      },
      {
        id: 'ma-integration',
        name: { en: 'M&A Talent Integration', es: 'Integración de Talento M&A' },
        description: { en: 'Merger and acquisition support', es: 'Apoyo en fusiones y adquisiciones' }
      },
      {
        id: 'culture-transformation',
        name: { en: 'Culture Transformation', es: 'Transformación Cultural' },
        description: { en: 'Cultural change initiatives', es: 'Iniciativas de cambio cultural' }
      },
      {
        id: 'change-management',
        name: { en: 'Change Management', es: 'Gestión del Cambio' },
        description: { en: 'Organizational change support', es: 'Apoyo en cambio organizacional' }
      },
      {
        id: 'workforce-planning',
        name: { en: 'Workforce Planning', es: 'Planificación de Fuerza Laboral' },
        description: { en: 'Strategic workforce planning', es: 'Planificación estratégica de fuerza laboral' }
      }
    ]
  }
];

export default SITE_SOLUTIONS;
