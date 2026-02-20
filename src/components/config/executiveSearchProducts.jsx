export const EXECUTIVE_SEARCH_PRODUCTS = [
  {
    id: 'c-suite-search',
    name: { en: 'C-Suite Search', es: 'Búsqueda C-Suite' },
    oneLiner: { 
      en: 'CEO, CFO, COO, and other chief executive placements. We work at the highest levels of your organization to find leaders who can transform strategy into reality.',
      es: 'Colocaciones de CEO, CFO, COO y otros ejecutivos principales. Trabajamos en los niveles más altos de su organización para encontrar líderes que puedan transformar la estrategia en realidad.'
    },
    outcomes: [
      { en: 'Secure transformational leaders', es: 'Asegurar líderes transformacionales' },
      { en: 'Board-ready candidates', es: 'Candidatos listos para Junta Directiva' },
      { en: 'Confidential process', es: 'Proceso confidencial' },
      { en: '90-day guarantee', es: 'Garantía de 90 días' }
    ],
    features: [
      { en: 'Global network', es: 'Red global' },
      { en: 'Board liaison', es: 'Enlace con Junta' },
      { en: 'Confidential', es: 'Confidencial' },
      { en: 'Full assessment', es: 'Evaluación completa' }
    ],
    process: [
      { 
        q: { en: 'Timeline?', es: '¿Cronograma?' },
        a: { en: '4-6 weeks to finalist slate', es: '4-6 semanas para lista final' }
      },
      { 
        q: { en: 'Guarantee?', es: '¿Garantía?' },
        a: { en: '90-day replacement guarantee', es: 'Garantía de reemplazo de 90 días' }
      },
      { 
        q: { en: 'Assessment?', es: '¿Evaluación?' },
        a: { en: 'Psychometric + board interview prep', es: 'Psicométrica + preparación para entrevista con Junta' }
      }
    ],
    routes: {
      details: 'ExecutiveSearchCSuite'
    },
    anchor: 'c-suite-search'
  },
  {
    id: 'senior-leadership',
    name: { en: 'Senior Leadership Search', es: 'Búsqueda de Liderazgo Senior' },
    oneLiner: { 
      en: 'VP and Director level placements across all functions. We identify functional specialists and cross-functional leaders who can execute your strategic vision.',
      es: 'Colocaciones a nivel VP y Director en todas las funciones. Identificamos especialistas funcionales y líderes interfuncionales que puedan ejecutar su visión estratégica.'
    },
    outcomes: [
      { en: 'Functional experts', es: 'Expertos funcionales' },
      { en: 'Cultural alignment', es: 'Alineación cultural' },
      { en: 'Fast ramp-up', es: 'Integración rápida' },
      { en: 'High retention', es: 'Alta retención' }
    ],
    features: [
      { en: 'Industry expertise', es: 'Expertise de industria' },
      { en: 'Cultural fit', es: 'Ajuste cultural' },
      { en: 'Deep assessment', es: 'Evaluación profunda' },
      { en: 'Market intel', es: 'Inteligencia de mercado' }
    ],
    process: [
      { 
        q: { en: 'Scope?', es: '¿Alcance?' },
        a: { en: 'All functions: Ops, Sales, Marketing, HR, Finance', es: 'Todas las funciones: Ops, Ventas, Marketing, RRHH, Finanzas' }
      },
      { 
        q: { en: 'Timeline?', es: '¿Cronograma?' },
        a: { en: '3-5 weeks to finalists', es: '3-5 semanas para finalistas' }
      },
      { 
        q: { en: 'Assessment?', es: '¿Evaluación?' },
        a: { en: 'Competency + culture + references', es: 'Competencia + cultura + referencias' }
      }
    ],
    routes: {
      details: 'ExecutiveSearchSeniorLeadership'
    },
    anchor: 'senior-leadership'
  },
  {
    id: 'board-solutions',
    name: { en: 'Board Solutions', es: 'Soluciones de Junta' },
    oneLiner: { 
      en: 'Board member search and advisory services. We help you build effective, diverse boards that provide strategic oversight and governance excellence.',
      es: 'Búsqueda de miembros de Junta Directiva y servicios de asesoría. Le ayudamos a construir juntas efectivas y diversas que proporcionen supervisión estratégica y excelencia en gobierno corporativo.'
    },
    outcomes: [
      { en: 'Diverse, skilled boards', es: 'Juntas diversas y capacitadas' },
      { en: 'Governance expertise', es: 'Expertise en gobernanza' },
      { en: 'Succession ready', es: 'Lista para sucesión' },
      { en: 'Independent directors', es: 'Directores independientes' }
    ],
    features: [
      { en: 'Governance focus', es: 'Enfoque en gobernanza' },
      { en: 'DEI emphasis', es: 'Énfasis en DEI' },
      { en: 'Succession planning', es: 'Planificación de sucesión' },
      { en: 'Independent search', es: 'Búsqueda independiente' }
    ],
    process: [
      { 
        q: { en: 'Board fit?', es: '¿Ajuste para Junta?' },
        a: { en: 'Governance assessment + culture fit', es: 'Evaluación de gobernanza + ajuste cultural' }
      },
      { 
        q: { en: 'Diversity?', es: '¿Diversidad?' },
        a: { en: 'Diverse slate commitment', es: 'Compromiso con lista diversa' }
      },
      { 
        q: { en: 'Advisory?', es: '¿Asesoría?' },
        a: { en: 'Board effectiveness consulting available', es: 'Consultoría de efectividad de Junta disponible' }
      }
    ],
    routes: {
      details: 'ExecutiveSearchBoardSolutions'
    },
    anchor: 'board-solutions'
  },
  {
    id: 'interim-management',
    name: { en: 'Interim Management', es: 'Gestión Interina' },
    oneLiner: { 
      en: 'Rapid deployment of interim executives for critical leadership roles. Perfect for transitions, transformations, and project-based leadership needs.',
      es: 'Despliegue rápido de ejecutivos interinos para roles de liderazgo críticos. Perfecto para transiciones, transformaciones y necesidades de liderazgo basadas en proyectos.'
    },
    outcomes: [
      { en: 'Days not weeks', es: 'Días no semanas' },
      { en: 'Change management', es: 'Gestión del cambio' },
      { en: 'Project delivery', es: 'Entrega de proyectos' },
      { en: 'Permanent option', es: 'Opción permanente' }
    ],
    features: [
      { en: 'Rapid deployment', es: 'Despliegue rápido' },
      { en: 'Transition support', es: 'Apoyo en transición' },
      { en: 'Project-based', es: 'Basado en proyectos' },
      { en: 'Conversion option', es: 'Opción de conversión' }
    ],
    process: [
      { 
        q: { en: 'Speed?', es: '¿Velocidad?' },
        a: { en: 'Deploy in 5-10 days', es: 'Despliegue en 5-10 días' }
      },
      { 
        q: { en: 'Duration?', es: '¿Duración?' },
        a: { en: 'Flexible: 3 months to 2+ years', es: 'Flexible: 3 meses a 2+ años' }
      },
      { 
        q: { en: 'Convert?', es: '¿Convertir?' },
        a: { en: 'Interim-to-permanent path available', es: 'Ruta de interino a permanente disponible' }
      }
    ],
    routes: {
      details: 'ExecutiveSearchInterim'
    },
    anchor: 'interim-management'
  },
  {
    id: 'talent-mapping',
    name: { en: 'Talent Mapping & Market Intelligence', es: 'Mapeo de Talento e Inteligencia de Mercado' },
    oneLiner: { 
      en: 'Strategic talent mapping and competitive intelligence for critical roles. Build your talent pipeline before you need it with proactive market analysis.',
      es: 'Mapeo estratégico de talento e inteligencia competitiva para roles críticos. Construya su pipeline de talento antes de necesitarlo con análisis de mercado proactivo.'
    },
    outcomes: [
      { en: 'Market insights', es: 'Insights de mercado' },
      { en: 'Competitive intel', es: 'Inteligencia competitiva' },
      { en: 'Pipeline ready', es: 'Pipeline listo' },
      { en: 'Succession plans', es: 'Planes de sucesión' }
    ],
    features: [
      { en: 'Market analysis', es: 'Análisis de mercado' },
      { en: 'Competitive landscape', es: 'Panorama competitivo' },
      { en: 'Pipeline building', es: 'Construcción de pipeline' },
      { en: 'Succession support', es: 'Apoyo en sucesión' }
    ],
    process: [
      { 
        q: { en: 'Deliverable?', es: '¿Entregable?' },
        a: { en: 'Market map + talent profiles', es: 'Mapa de mercado + perfiles de talento' }
      },
      { 
        q: { en: 'Use case?', es: '¿Caso de uso?' },
        a: { en: 'Pre-search intelligence or pipeline building', es: 'Inteligencia pre-búsqueda o construcción de pipeline' }
      },
      { 
        q: { en: 'Update?', es: '¿Actualización?' },
        a: { en: 'Quarterly refreshes available', es: 'Actualizaciones trimestrales disponibles' }
      }
    ],
    routes: {
      details: 'ExecutiveSearchTalentMapping'
    },
    anchor: 'talent-mapping'
  }
];