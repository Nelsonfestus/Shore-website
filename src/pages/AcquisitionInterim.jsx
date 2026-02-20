import React from 'react';
import SolutionTemplate from '../components/templates/SolutionTemplate';
import { useLanguage } from '../components/LanguageContext';

export default function AcquisitionInterim() {
  const { language } = useLanguage();

  const solutionData = {
    name: {
      en: 'Interim Management',
      es: 'Gestión Interina'
    },
    description: {
      en: 'Experienced executives available immediately to lead critical initiatives, cover transitions, or drive transformations.',
      es: 'Ejecutivos experimentados disponibles inmediatamente para liderar iniciativas críticas, cubrir transiciones o impulsar transformaciones.'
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
      name: { en: 'Mass Recruitment & RPO', es: 'Reclutamiento Masivo y RPO' },
      tagline: { en: 'Scalable recruitment for high-volume needs', es: 'Reclutamiento escalable para necesidades de alto volumen' },
      route: 'AcquisitionMassRPO',
      iconColor: 'bg-orange-500'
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
      badge: { en: 'Interim Management', es: 'Gestión Interina' },
      title: { en: 'Interim Management', es: 'Gestión Interina' },
      subtitle: { en: 'IMMEDIATE LEADERSHIP FOR CRITICAL MOMENTS', es: 'LIDERAZGO INMEDIATO PARA MOMENTOS CRÍTICOS' },
      description: {
        en: 'Deploy seasoned executives immediately to navigate transitions, lead transformations, or stabilize operations during critical periods.',
        es: 'Despliegue ejecutivos experimentados inmediatamente para navegar transiciones, liderar transformaciones o estabilizar operaciones durante períodos críticos.'
      },
      ctaPrimary: { en: 'Get Started', es: 'Comenzar' },
      ctaSecondary: { en: 'Learn More', es: 'Conocer Más' },
      backgroundImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/7fd4dac14_image.png',
      overlayStyles: [
        { type: 'filter', value: 'blur(1.5px)' },
        { type: 'gradient', value: 'linear-gradient(to bottom, rgba(10, 22, 40, 0.75), rgba(10, 22, 40, 0.85), rgba(10, 22, 40, 0.90))' },
        { type: 'gradient', value: 'linear-gradient(to right, rgba(10, 22, 40, 0.70), transparent, rgba(10, 22, 40, 0.70))' }
      ]
    },
    overviewBenefits: {
      title: { en: 'Overview & Benefits', es: 'Descripción General y Beneficios' },
      description: {
        en: 'Our interim management service deploys experienced executives immediately to lead critical initiatives, navigate transitions, or stabilize operations. These seasoned leaders bring proven track records and can make an impact from day one without lengthy onboarding.',
        es: 'Nuestro servicio de gestión interina despliega ejecutivos experimentados inmediatamente para liderar iniciativas críticas, navegar transiciones o estabilizar operaciones. Estos líderes experimentados aportan historiales comprobados y pueden generar impacto desde el primer día sin largos períodos de incorporación.'
      },
      points: [
        { en: 'Immediate deployment within days', es: 'Despliegue inmediato en días' },
        { en: 'Specialized crisis and transformation expertise', es: 'Experiencia especializada en crisis y transformación' },
        { en: 'Objective external perspective and decision-making', es: 'Perspectiva externa objetiva y toma de decisiones' },
        { en: 'Flexible engagement models and duration', es: 'Modelos de compromiso y duración flexibles' },
        { en: 'Deep functional and industry expertise', es: 'Experiencia funcional e industrial profunda' },
        { en: 'Structured knowledge transfer upon exit', es: 'Transferencia estructurada de conocimiento al salir' }
      ]
    },
    proofStats: [],
    productsHeading: {
      title: { en: 'Explore Other Acquisition Services', es: 'Explora Otros Servicios de Adquisición' },
      subtitle: { en: 'Comprehensive talent solutions for every organizational need', es: 'Soluciones integrales de talento para cada necesidad organizacional' }
    },
    benefits: {
      title: { en: 'Why Interim Management Delivers Results', es: 'Por Qué la Gestión Interina Entrega Resultados' },
      items: [
        {
          icon: 'Clock',
          label: { en: 'Immediate Deployment & Impact', es: 'Despliegue e Impacto Inmediato' },
          description: { en: 'Access proven executives who can start within days, not months. Our interim leaders bring battle-tested experience and hit the ground running, delivering measurable impact from week one without lengthy onboarding.', es: 'Acceda a ejecutivos probados que pueden comenzar en días, no meses. Nuestros líderes interinos aportan experiencia probada en batalla y comienzan a entregar resultados desde la primera semana sin largos períodos de incorporación.' }
        },
        {
          icon: 'Shield',
          label: { en: 'Crisis & Transformation Leadership', es: 'Liderazgo en Crisis y Transformación' },
          description: { en: 'Expert executives specialized in navigating complex challenges including restructuring, turnarounds, M&A integration, regulatory compliance, digital transformation, and organizational change management initiatives.', es: 'Ejecutivos expertos especializados en navegar desafíos complejos incluyendo reestructuración, turnarounds, integración de M&A, cumplimiento regulatorio, transformación digital e iniciativas de gestión del cambio organizacional.' }
        },
        {
          icon: 'Target',
          label: { en: 'Objective External Perspective', es: 'Perspectiva Externa Objetiva' },
          description: { en: 'Benefit from unbiased strategic thinking and decision-making unconstrained by internal politics, organizational history, or career considerations, enabling bold actions and difficult decisions when needed most.', es: 'Benefíciese del pensamiento estratégico y toma de decisiones imparciales, sin restricciones de política interna, historia organizacional o consideraciones de carrera, permitiendo acciones audaces y decisiones difíciles cuando más se necesitan.' }
        },
        {
          icon: 'Briefcase',
          label: { en: 'Flexible Engagement Models', es: 'Modelos de Compromiso Flexibles' },
          description: { en: 'Tailored engagement structures from full-time executive roles to part-time advisory capacity, with flexible durations, clear deliverables, and exit strategies aligned to your specific situation and timeline requirements.', es: 'Estructuras de compromiso personalizadas desde roles ejecutivos de tiempo completo hasta capacidad de asesoría de medio tiempo, con duraciones flexibles, entregables claros y estrategias de salida alineadas a su situación específica y requisitos de cronograma.' }
        },
        {
          icon: 'Award',
          label: { en: 'Specialized Functional Expertise', es: 'Experiencia Funcional Especializada' },
          description: { en: 'Access interim leaders with deep expertise across all functions—CFO, COO, CIO, CHRO, and specialized roles—bringing proven methodologies, industry best practices, and established networks to accelerate outcomes.', es: 'Acceda a líderes interinos con experiencia profunda en todas las funciones—CFO, COO, CIO, CHRO y roles especializados—aportando metodologías probadas, mejores prácticas de la industria y redes establecidas para acelerar resultados.' }
        }
      ]
    },
    processSteps: {
      title: { en: 'Our Interim Management Process', es: 'Nuestro Proceso de Gestión Interina' },
      subtitle: { en: 'Rapid deployment of executive leadership to address critical business needs', es: 'Despliegue rápido de liderazgo ejecutivo para abordar necesidades empresariales críticas' },
      steps: [
        {
          title: { en: 'Urgent Needs Assessment', es: 'Evaluación de Necesidades Urgentes' },
          description: { en: 'Rapid diagnosis of your critical situation including business challenges, organizational dynamics, key stakeholders, deliverable expectations, and timeline constraints to ensure precise interim leader matching.', es: 'Diagnóstico rápido de su situación crítica incluyendo desafíos empresariales, dinámica organizacional, stakeholders clave, expectativas de entregables y restricciones de cronograma para asegurar emparejamiento preciso del líder interino.' }
        },
        {
          title: { en: 'Executive Matching & Selection', es: 'Emparejamiento y Selección de Ejecutivo' },
          description: { en: 'Immediate identification of interim executives from our pre-vetted network whose experience, industry knowledge, functional expertise, and leadership style precisely match your situation and organizational culture.', es: 'Identificación inmediata de ejecutivos interinos de nuestra red pre-evaluada cuya experiencia, conocimiento de la industria, experiencia funcional y estilo de liderazgo coincidan precisamente con su situación y cultura organizacional.' }
        },
        {
          title: { en: 'Accelerated Onboarding', es: 'Incorporación Acelerada' },
          description: { en: 'Expedited integration including comprehensive briefings on business context, organizational structure, key relationships, and critical priorities, enabling your interim leader to become productive within the first week.', es: 'Integración acelerada incluyendo briefings exhaustivos sobre contexto empresarial, estructura organizacional, relaciones clave y prioridades críticas, permitiendo que su líder interino sea productivo dentro de la primera semana.' }
        },
        {
          title: { en: 'Stakeholder Alignment', es: 'Alineación de Stakeholders' },
          description: { en: 'Facilitated introductions and relationship building with board members, executive team, direct reports, and key stakeholders to establish credibility, build trust, and secure buy-in for necessary initiatives.', es: 'Introducciones facilitadas y construcción de relaciones con miembros del consejo, equipo ejecutivo, reportes directos y stakeholders clave para establecer credibilidad, construir confianza y asegurar apoyo para iniciativas necesarias.' }
        },
        {
          title: { en: 'Performance Monitoring & Support', es: 'Monitoreo y Soporte de Rendimiento' },
          description: { en: 'Regular check-ins and progress reviews to ensure deliverables are on track, obstacles are addressed promptly, and adjustments are made as situations evolve to maximize interim leader effectiveness.', es: 'Seguimientos regulares y revisiones de progreso para asegurar que los entregables estén en curso, los obstáculos se aborden rápidamente y se hagan ajustes a medida que las situaciones evolucionan para maximizar la efectividad del líder interino.' }
        },
        {
          title: { en: 'Transition & Knowledge Transfer', es: 'Transición y Transferencia de Conocimiento' },
          description: { en: 'Structured exit planning including documentation of processes, knowledge transfer to permanent leadership, team development, and recommendations for sustaining improvements achieved during the interim period.', es: 'Planificación de salida estructurada incluyendo documentación de procesos, transferencia de conocimiento al liderazgo permanente, desarrollo de equipos y recomendaciones para sostener mejoras logradas durante el período interino.' }
        }
      ]
    },
    finalCTA: {
      title: { en: 'Secure Agile Leadership When It Matters Most', es: 'Asegure Liderazgo Ágil Cuando Más Importa' },
      description: {
        en: "Connect with our network of interim executives ready to deploy immediately and drive results in your most critical situations.",
        es: 'Conéctese con nuestra red de ejecutivos interinos listos para desplegarse inmediatamente e impulsar resultados en sus situaciones más críticas.'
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