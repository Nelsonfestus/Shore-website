import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronRight, Check, Mail, Phone, ChevronDown } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { Helmet } from 'react-helmet-async';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50/50 transition-colors"
      >
        <span className="font-semibold text-slate-900 pr-4 text-lg">{question}</span>
        <ChevronRight className={`w-5 h-5 text-slate-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48' : 'max-h-0'}`}>
        <p className="px-6 pb-6 text-slate-600 leading-relaxed text-base">{answer}</p>
      </div>
    </div>
  );
}

export default function AssessmentBehavioral() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });

  const metaDescription = language === 'es'
    ? 'Shore: Análisis conductual con certificación Hogan. Evaluaciones de comportamiento para líderes. Decisiones de talento basadas en ciencia. 65+ años.'
    : 'Shore: Hogan-certified behavioral analysis. Leadership behavior assessments. Science-based talent decisions. 65+ years experience.';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      breadcrumb: ['Home', 'Solutions', 'Talent Assessment', 'Behavioral Analysis'],
      heroTitle: 'Behavioral Analysis',
      heroSubtitle: 'Understand motivations and drivers',
      heroDescription: 'Deep behavioral insights that reveal personality traits, core motivations, and workplace behaviors to optimize team performance and individual satisfaction.',
      
      overviewTitle: 'Overview & Benefits',
      overviewText: 'Our behavioral analysis uses the Hogan Assessment Suite - the world\'s #1 psychometric evaluation platform trusted by 75% of Fortune 500 companies. This comprehensive approach combines personality, motivations, values, and derailers to provide a complete understanding of workplace behavior, leadership potential, and career success factors.',
      benefits: [
        'Predict job performance and leadership success',
        'Identify career derailers before they impact performance',
        'Understand core motivations and values alignment',
        'Assess reasoning and problem-solving capabilities',
        'Optimize team dynamics and reduce conflicts'
      ],
      
      hoganSuiteTitle: 'The Hogan Assessment Suite',
      hoganSuiteText: 'Our behavioral analysis is powered by the complete Hogan methodology, combining four scientifically validated assessments that measure different aspects of personality and potential:',
      hoganAssessments: [
        {
          name: 'HPS',
          fullName: 'Hogan Personality Inventory',
          description: 'Evaluates bright-side personality traits to predict how people work, lead, and achieve success.',
          scales: [
            'Seven Primary Scales: Adjustment, Ambition, Sociability, Interpersonal Sensitivity, Prudence, Inquisitive, Learning Approach',
            'Six Occupational Scales: Service Orientation, Stress Tolerance, Reliability, Clerical Potential, Sales Potential, Managerial Potential'
          ]
        },
        {
          name: 'HDS',
          fullName: 'Hogan Development Survey',
          description: 'Identifies dark-side personality traits that can derail careers, especially under stress or pressure.',
          scales: [
            'Eleven Personality Scales: Excitable, Skeptical, Cautious, Reserved, Leisurely, Bold, Mischievous, Colorful, Imaginative, Diligent, Dutiful'
          ]
        },
        {
          name: 'MVPI',
          fullName: 'Motives, Values, Preferences Inventory',
          description: 'Reveals what motivates candidates and the work environments where they will be most productive.',
          scales: [
            'Ten Primary Scales: Recognition, Power, Hedonism, Altruistic, Affiliation, Tradition, Security, Commerce, Aesthetics, Science',
            'Five Subscales: Beliefs, Preferred Occupations, Aversions, Preferred Relationships'
          ]
        },
        {
          name: 'HBRI',
          fullName: 'Hogan Business Reasoning Inventory',
          description: 'Measures reasoning style and problem-solving capacity, identifying areas for development.',
          scales: [
            'Qualitative Reasoning: Logical and verbal thinking for tactical problem-solving',
            'Quantitative Reasoning: Numerical and analytical ability for strategic thinking'
          ]
        }
      ],

      processTitle: 'Our Process & Methodology',
      processSteps: [
        { title: 'Assessment Selection', desc: 'Choose the right combination of behavioral tools for your objectives.' },
        { title: 'Data Collection', desc: 'Administer validated personality and motivational assessments.' },
        { title: 'Expert Interpretation', desc: 'Certified professionals analyze patterns and provide insights.' },
        { title: 'Actionable Recommendations', desc: 'Receive practical guidance for development and team optimization.' }
      ],

      impactTitle: 'Impact & Results',
      impactText: 'Organizations using behavioral analysis see improvements in team effectiveness, employee engagement, and retention.',
      impactStats: [
        { label: 'Increase in Team Effectiveness', value: '50%' },
        { label: 'Improvement in Engagement', value: '40%' },
        { label: 'Reduction in Conflicts', value: '35%' }
      ],

      journeyTitle: 'The Participant Journey',
      journeyText: 'Participants gain valuable self-awareness about their behavioral tendencies, motivations, and potential blind spots, with personalized feedback that supports their professional growth.',

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'What behavioral tools do you use?', a: 'We primarily use the Hogan suite of assessments (HPS, HDS, MVPI) along with complementary tools tailored to specific needs.' },
        { q: 'How is behavioral analysis different from personality testing?', a: 'Behavioral analysis goes deeper by examining not just traits, but motivations, values, and potential derailers under stress.' },
        { q: 'Can behavioral insights improve team performance?', a: 'Yes, understanding team members\' behavioral styles and motivations enables better collaboration, communication, and conflict resolution.' }
      ],

      relatedTitle: 'Explore Other Assessment Services',
      relatedServices: [
        { title: 'Custom Talent Assessments', desc: 'Personalized design for precise results', page: 'AssessmentCustomTalent', color: 'blue' },
        { title: 'Leadership Competency', desc: 'Develop current and future leaders', page: 'AssessmentLeadershipCompetency', color: 'purple' },
        { title: 'Assessment Centers', desc: 'Real simulations, multidimensional insights', page: 'AssessmentCenters', color: 'orange' }
      ],

      ctaTitle: 'Ready to Get Started?',
      ctaText: 'Contact us to discover how behavioral analysis can transform your team dynamics and individual performance.',
      formTitle: 'Request a Consultation',
      submitButton: 'Send Request'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Evaluación de Talento', 'Análisis de Comportamiento'],
      heroTitle: 'Análisis de Comportamiento',
      heroSubtitle: 'Comprende las motivaciones e impulsores',
      heroDescription: 'Insights profundos de comportamiento que revelan rasgos de personalidad, motivaciones centrales y comportamientos laborales para optimizar el desempeño del equipo y la satisfacción individual.',
      
      overviewTitle: 'Descripción y Beneficios',
      overviewText: 'Nuestro análisis de comportamiento utiliza la Suite de Evaluaciones Hogan - la plataforma de evaluación psicométrica #1 del mundo, utilizada por el 75% de las empresas Fortune 500. Este enfoque integral combina personalidad, motivaciones, valores y descarriladores para proporcionar una comprensión completa del comportamiento laboral, potencial de liderazgo y factores de éxito profesional.',
      benefits: [
        'Predecir desempeño laboral y éxito en liderazgo',
        'Identificar descarriladores de carrera antes de que impacten',
        'Comprender motivaciones centrales y alineación de valores',
        'Evaluar razonamiento y capacidades de resolución de problemas',
        'Optimizar dinámicas de equipo y reducir conflictos'
      ],
      
      hoganSuiteTitle: 'La Suite de Evaluaciones Hogan',
      hoganSuiteText: 'Nuestro análisis conductual está impulsado por la metodología completa de Hogan, combinando cuatro evaluaciones científicamente validadas que miden diferentes aspectos de la personalidad y el potencial:',
      hoganAssessments: [
        {
          name: 'HPS',
          fullName: 'Inventario de Personalidad Hogan',
          description: 'Evalúa rasgos de personalidad positivos para predecir cómo las personas trabajan, lideran y logran el éxito.',
          scales: [
            'Siete Escalas Primarias: Adaptabilidad, Ambición, Sociabilidad, Sensibilidad Interpersonal, Prudencia, Curiosidad, Estilo de Aprendizaje',
            'Seis Escalas Ocupacionales: Orientación al Servicio, Tolerancia al Estrés, Fiabilidad, Capacidad de Oficina, Potencial de Ventas, Potencial Gerencial'
          ]
        },
        {
          name: 'HDS',
          fullName: 'Encuesta de Desarrollo Hogan',
          description: 'Identifica rasgos de personalidad del lado oscuro que pueden descarrilar carreras, especialmente bajo estrés o presión.',
          scales: [
            'Once Escalas de Personalidad: Volátil, Escéptico, Pasividad, Reservado, Pasivo-Agresivo, Arrogancia, Arriesgado, Melodramático, Imaginativo, Perfeccionista, Servicial'
          ]
        },
        {
          name: 'MVPI',
          fullName: 'Inventario de Motivos, Valores y Preferencias',
          description: 'Revela qué motiva a los candidatos y los ambientes de trabajo donde serán más productivos.',
          scales: [
            'Diez Escalas Primarias: Reconocimiento, Poder, Hedonismo, Altruismo, Afiliación, Conservadurismo, Seguridad, Mente Comercial, Estética, Ciencia',
            'Cinco Subescalas: Creencias, Ocupaciones Preferentes, Aversiones, Relaciones Preferidas'
          ]
        },
        {
          name: 'HBRI',
          fullName: 'Inventario de Razonamiento de Negocios Hogan',
          description: 'Mide estilo de razonamiento y capacidad de resolución de problemas, identificando áreas de desarrollo.',
          scales: [
            'Razonamiento Cualitativo: Pensamiento lógico y verbal para resolución táctica de problemas',
            'Razonamiento Cuantitativo: Habilidad numérica y analítica para pensamiento estratégico'
          ]
        }
      ],

      processTitle: 'Nuestro Proceso y Metodología',
      processSteps: [
        { title: 'Selección de Evaluación', desc: 'Elegir la combinación correcta de herramientas conductuales para sus objetivos.' },
        { title: 'Recolección de Datos', desc: 'Administrar evaluaciones validadas de personalidad y motivación.' },
        { title: 'Interpretación Experta', desc: 'Profesionales certificados analizan patrones y proporcionan insights.' },
        { title: 'Recomendaciones Accionables', desc: 'Recibir orientación práctica para desarrollo y optimización de equipo.' }
      ],

      impactTitle: 'Impacto y Resultados',
      impactText: 'Las organizaciones que utilizan análisis de comportamiento ven mejoras en la efectividad del equipo, compromiso de empleados y retención.',
      impactStats: [
        { label: 'Aumento en Efectividad del Equipo', value: '50%' },
        { label: 'Mejora en Compromiso', value: '40%' },
        { label: 'Reducción en Conflictos', value: '35%' }
      ],

      journeyTitle: 'El Recorrido del Participante',
      journeyText: 'Los participantes obtienen valiosa autoconciencia sobre sus tendencias conductuales, motivaciones y posibles puntos ciegos, con retroalimentación personalizada que apoya su crecimiento profesional.',

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Qué herramientas conductuales utilizan?', a: 'Utilizamos principalmente la suite de evaluaciones Hogan (HPS, HDS, MVPI) junto con herramientas complementarias adaptadas a necesidades específicas.' },
        { q: '¿En qué se diferencia el análisis conductual de las pruebas de personalidad?', a: 'El análisis conductual profundiza al examinar no solo rasgos, sino motivaciones, valores y potenciales descarriladores bajo estrés.' },
        { q: '¿Pueden los insights conductuales mejorar el desempeño del equipo?', a: 'Sí, comprender los estilos conductuales y motivaciones de los miembros del equipo permite mejor colaboración, comunicación y resolución de conflictos.' }
      ],

      relatedTitle: 'Explorar Otros Servicios de Evaluación',
      relatedServices: [
        { title: 'Evaluaciones de Talento a Medida', desc: 'Diseño personalizado para resultados precisos', page: 'AssessmentCustomTalent', color: 'blue' },
        { title: 'Competencias de Liderazgo', desc: 'Desarrolla líderes actuales y futuros', page: 'AssessmentLeadershipCompetency', color: 'purple' },
        { title: 'Centros de Evaluación', desc: 'Simulaciones reales, insights multidimensionales', page: 'AssessmentCenters', color: 'orange' }
      ],

      ctaTitle: '¿Listo para Comenzar?',
      ctaText: 'Contáctenos para descubrir cómo el análisis conductual puede transformar la dinámica de su equipo y el desempeño individual.',
      formTitle: 'Solicitar una Consulta',
      submitButton: 'Enviar Solicitud'
    }
  };

  const t = content[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(language === 'en' ? 'Thank you! We will contact you within 24 hours.' : '¡Gracias! Te contactaremos en 24 horas.');
    setFormData({ fullName: '', email: '', company: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{language === 'es' ? 'Shore - Análisis de Comportamiento' : 'Shore - Behavioral Analysis'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Análisis de Comportamiento' : 'Shore - Behavioral Analysis'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Análisis de Comportamiento' : 'Shore - Behavioral Analysis'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>

      {/* Breadcrumbs */}
      <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-200/60 pt-20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            {t.breadcrumb.map((crumb, index) => (
              <React.Fragment key={index}>
                {index > 0 && <ChevronRight className="w-4 h-4" />}
                {index < t.breadcrumb.length - 1 ? (
                  <Link 
                    to={createPageUrl(crumb === 'Home' || crumb === 'Inicio' ? 'Home' : crumb === 'Solutions' || crumb === 'Soluciones' ? 'Home' : 'Assessment')} 
                    className="hover:text-blue-600 transition-all duration-200 hover:underline underline-offset-4"
                  >
                    {crumb}
                  </Link>
                ) : (
                  <span className="text-slate-900 font-semibold">{crumb}</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Section - Background Image */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/e0f5b81e3_image.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/85 via-green-800/80 to-teal-900/85"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.heroTitle}
          </h1>
          <p className="text-2xl text-white/95 mb-3 font-light tracking-wide drop-shadow-lg">
            {t.heroSubtitle}
          </p>
          <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            {t.heroDescription}
          </p>
        </div>
      </section>

      {/* Overview & Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">{t.overviewTitle}</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed text-center">{t.overviewText}</p>
          
          <div className="grid md:grid-cols-2 gap-4">
            {t.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-green-50/50 hover:shadow-sm hover:scale-[1.02] transition-all duration-300">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hogan Suite Details */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">{t.hoganSuiteTitle}</h2>
          <p className="text-lg text-gray-700 mb-12 text-center max-w-3xl mx-auto">{t.hoganSuiteText}</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {t.hoganAssessments.map((assessment, index) => {
              const [isOpen, setIsOpen] = React.useState(false);
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-xl hover:shadow-green-500/10 hover:border-green-300 hover:scale-[1.02] transition-all duration-300 overflow-hidden">
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-lg">{assessment.name}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900">{assessment.fullName}</h3>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                    <p className="text-gray-700 leading-relaxed">{assessment.description}</p>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="px-6 pb-6 space-y-2 border-t border-gray-100 pt-4">
                      {assessment.scales.map((scale, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{scale}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process & Methodology */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">{t.processTitle}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-green-500 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact & Results */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">{t.impactTitle}</h2>
          <p className="text-lg text-gray-700 mb-12 text-center max-w-3xl mx-auto">{t.impactText}</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {t.impactStats.map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-xl hover:bg-green-50/30 hover:shadow-lg hover:shadow-green-500/10 hover:scale-[1.05] hover:-translate-y-1 transition-all duration-300">
                <div className="text-5xl font-bold text-green-600 mb-2">{stat.value}</div>
                <div className="text-gray-700 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate Journey */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.journeyTitle}</h2>
          <p className="text-lg text-gray-700 leading-relaxed">{t.journeyText}</p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t.faqTitle}</h2>
          <div className="space-y-4">
            {t.faqs.map((faq, index) => (
              <FaqItem key={index} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">{t.relatedTitle}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.relatedServices.map((service, index) => (
              <Link
                key={index}
                to={createPageUrl(service.page)}
                className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-green-300 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${service.color}-500 to-${service.color}-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <ChevronRight className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA & Contact Form */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.ctaTitle}</h2>
            <p className="text-lg text-gray-700">{t.ctaText}</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{t.formTitle}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input 
                  placeholder={language === 'en' ? 'Full Name' : 'Nombre Completo'}
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  required
                />
                <Input 
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Input 
                  placeholder={language === 'en' ? 'Company' : 'Empresa'}
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                />
                <Input 
                  type="tel"
                  placeholder={language === 'en' ? 'Phone' : 'Teléfono'}
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <Textarea 
                placeholder={language === 'en' ? 'Tell us about your needs...' : 'Cuéntanos sobre tus necesidades...'}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="min-h-[120px]"
              />
              <Button type="submit" size="lg" className="w-full bg-green-500 hover:bg-green-600 text-white">
                <Mail className="w-5 h-5 mr-2" />
                {t.submitButton}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}