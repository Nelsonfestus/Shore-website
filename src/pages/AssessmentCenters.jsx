import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronRight, Check, Mail, Phone, ChevronDown } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';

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

export default function AssessmentCenters() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      breadcrumb: ['Home', 'Solutions', 'Talent Assessment', 'Assessment Centers'],
      heroTitle: 'Assessment Centers',
      heroSubtitle: 'Real simulations, multidimensional insights',
      heroDescription: 'Comprehensive assessment centers using real-world simulations, exercises, and 360° feedback to evaluate candidates across multiple competencies and contexts.',
      
      overviewTitle: 'Overview & Benefits',
      overviewText: 'Our Assessment Centers go beyond traditional interviews and psychometric tests by using real-world simulations and situational exercises. This advanced online platform allows direct observation of candidates completing realistic scenarios and tasks that executives face in business, providing a complete profile of behaviors and leadership aptitudes through actual performance.',
      benefits: [
        'Observe behavior in real job simulations',
        'Evaluate multiple competencies simultaneously',
        'Reduce bias through structured observation',
        'Predict on-the-job performance with high accuracy',
        'Provide rich developmental feedback'
      ],

      simulationsTitle: 'Assessment Simulations & Exercises',
      simulationsText: 'Our assessment centers utilize a variety of proven simulation techniques that mirror real workplace challenges:',
      simulations: [
        {
          name: 'In-Basket Exercise',
          description: 'Participants manage a realistic inbox of emails, memos, and requests, making decisions under time pressure.',
          evaluates: ['Prioritization', 'Decision-making', 'Time management', 'Written communication', 'Delegation skills']
        },
        {
          name: 'Role-Play Scenarios',
          description: 'Interactive scenarios with trained actors playing employees, clients, or stakeholders requiring difficult conversations.',
          evaluates: ['Interpersonal skills', 'Conflict resolution', 'Influence', 'Coaching ability', 'Emotional intelligence']
        },
        {
          name: 'Case Study Analysis',
          description: 'Complex business problems requiring analysis, strategic thinking, and presentation of recommendations.',
          evaluates: ['Analytical thinking', 'Strategic planning', 'Problem-solving', 'Presentation skills', 'Business acumen']
        },
        {
          name: 'Group Discussion',
          description: 'Collaborative exercises where participants work as a team to solve problems or reach consensus.',
          evaluates: ['Collaboration', 'Leadership', 'Listening skills', 'Persuasion', 'Team dynamics']
        },
        {
          name: 'Presentation Exercise',
          description: 'Candidates prepare and deliver formal presentations on business topics to assessors playing stakeholders.',
          evaluates: ['Communication', 'Confidence', 'Structure', 'Handling questions', 'Executive presence']
        }
      ],

      processTitle: 'Our Process & Methodology',
      processSteps: [
        { title: 'Center Design', desc: 'Design custom exercises that mirror your real-world challenges and competencies.' },
        { title: 'Assessor Training', desc: 'Train certified assessors in behavioral observation and evaluation techniques.' },
        { title: 'Center Execution', desc: 'Conduct assessment center with multiple exercises and trained observers.' },
        { title: 'Integration & Reporting', desc: 'Integrate findings into comprehensive reports with clear recommendations.' }
      ],

      impactTitle: 'Impact & Results',
      impactText: 'Assessment centers are among the most predictive talent evaluation methods, significantly improving selection accuracy.',
      impactStats: [
        { label: 'Predictive Validity', value: '65%' },
        { label: 'Reduction in Selection Errors', value: '50%' },
        { label: 'Candidate Satisfaction', value: '85%' }
      ],

      journeyTitle: 'The Participant Journey',
      journeyText: 'Participants engage in a professional, challenging experience that showcases their capabilities. They receive detailed feedback on their performance, strengths, and development opportunities.',

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How long does an assessment center take?', a: 'Most assessment centers run for 4-8 hours, though executive-level centers may extend to a full day or more.' },
        { q: 'How many participants can you assess at once?', a: 'We typically assess 6-12 participants simultaneously, ensuring adequate observation and personalized feedback.' },
        { q: 'Can assessment centers be conducted virtually?', a: 'Yes, we offer virtual assessment centers with digital simulations and remote observation, maintaining assessment rigor.' }
      ],

      relatedTitle: 'Explore Other Assessment Services',
      relatedServices: [
        { title: 'Custom Talent Assessments', desc: 'Personalized design for precise results', page: 'AssessmentCustomTalent', color: 'blue' },
        { title: 'Behavioral Analysis', desc: 'Understand motivations and drivers', page: 'AssessmentBehavioral', color: 'green' },
        { title: 'Leadership Competency', desc: 'Develop current and future leaders', page: 'AssessmentLeadershipCompetency', color: 'purple' }
      ],

      ctaTitle: 'Ready to Get Started?',
      ctaText: 'Contact us to design a custom assessment center that reveals true talent potential.',
      formTitle: 'Request a Consultation',
      submitButton: 'Send Request'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Evaluación de Talento', 'Centros de Evaluación'],
      heroTitle: 'Centros de Evaluación',
      heroSubtitle: 'Simulaciones reales, insights multidimensionales',
      heroDescription: 'Centros de evaluación integrales que utilizan simulaciones del mundo real, ejercicios y feedback 360° para evaluar candidatos en múltiples competencias y contextos.',
      
      overviewTitle: 'Descripción y Beneficios',
      overviewText: 'Nuestros Centros de Evaluación van más allá de entrevistas tradicionales y pruebas psicométricas utilizando simulaciones del mundo real y ejercicios situacionales. Esta plataforma avanzada en línea permite la observación directa de candidatos completando escenarios y tareas realistas que los ejecutivos enfrentan en los negocios, proporcionando un perfil completo de comportamientos y aptitudes de liderazgo a través del desempeño real.',
      benefits: [
        'Observar comportamiento en simulaciones laborales reales',
        'Evaluar múltiples competencias simultáneamente',
        'Reducir sesgo a través de observación estructurada',
        'Predecir desempeño laboral con alta precisión',
        'Proporcionar retroalimentación de desarrollo rica'
      ],

      simulationsTitle: 'Simulaciones y Ejercicios de Evaluación',
      simulationsText: 'Nuestros centros de evaluación utilizan una variedad de técnicas de simulación probadas que reflejan desafíos laborales reales:',
      simulations: [
        {
          name: 'Ejercicio de Bandeja de Entrada',
          description: 'Los participantes gestionan una bandeja de entrada realista de correos, memorandos y solicitudes, tomando decisiones bajo presión de tiempo.',
          evaluates: ['Priorización', 'Toma de decisiones', 'Gestión del tiempo', 'Comunicación escrita', 'Habilidades de delegación']
        },
        {
          name: 'Escenarios de Role-Play',
          description: 'Escenarios interactivos con actores capacitados que interpretan empleados, clientes o stakeholders que requieren conversaciones difíciles.',
          evaluates: ['Habilidades interpersonales', 'Resolución de conflictos', 'Influencia', 'Capacidad de coaching', 'Inteligencia emocional']
        },
        {
          name: 'Análisis de Caso de Estudio',
          description: 'Problemas de negocio complejos que requieren análisis, pensamiento estratégico y presentación de recomendaciones.',
          evaluates: ['Pensamiento analítico', 'Planificación estratégica', 'Resolución de problemas', 'Habilidades de presentación', 'Visión de negocio']
        },
        {
          name: 'Discusión Grupal',
          description: 'Ejercicios colaborativos donde los participantes trabajan en equipo para resolver problemas o alcanzar consenso.',
          evaluates: ['Colaboración', 'Liderazgo', 'Habilidades de escucha', 'Persuasión', 'Dinámica de equipo']
        },
        {
          name: 'Ejercicio de Presentación',
          description: 'Los candidatos preparan y entregan presentaciones formales sobre temas de negocio a evaluadores que interpretan stakeholders.',
          evaluates: ['Comunicación', 'Confianza', 'Estructura', 'Manejo de preguntas', 'Presencia ejecutiva']
        }
      ],

      processTitle: 'Nuestro Proceso y Metodología',
      processSteps: [
        { title: 'Diseño del Centro', desc: 'Diseñar ejercicios personalizados que reflejen sus desafíos del mundo real y competencias.' },
        { title: 'Capacitación de Evaluadores', desc: 'Capacitar evaluadores certificados en técnicas de observación y evaluación conductual.' },
        { title: 'Ejecución del Centro', desc: 'Conducir centro de evaluación con múltiples ejercicios y observadores capacitados.' },
        { title: 'Integración y Reportes', desc: 'Integrar hallazgos en informes integrales con recomendaciones claras.' }
      ],

      impactTitle: 'Impacto y Resultados',
      impactText: 'Los centros de evaluación están entre los métodos de evaluación de talento más predictivos, mejorando significativamente la precisión de selección.',
      impactStats: [
        { label: 'Validez Predictiva', value: '65%' },
        { label: 'Reducción en Errores de Selección', value: '50%' },
        { label: 'Satisfacción del Candidato', value: '85%' }
      ],

      journeyTitle: 'El Recorrido del Participante',
      journeyText: 'Los participantes participan en una experiencia profesional y desafiante que muestra sus capacidades. Reciben retroalimentación detallada sobre su desempeño, fortalezas y oportunidades de desarrollo.',

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Cuánto tiempo toma un centro de evaluación?', a: 'La mayoría de los centros de evaluación duran 4-8 horas, aunque los centros de nivel ejecutivo pueden extenderse a un día completo o más.' },
        { q: '¿Cuántos participantes pueden evaluar a la vez?', a: 'Típicamente evaluamos 6-12 participantes simultáneamente, asegurando observación adecuada y retroalimentación personalizada.' },
        { q: '¿Se pueden realizar centros de evaluación virtualmente?', a: 'Sí, ofrecemos centros de evaluación virtuales con simulaciones digitales y observación remota, manteniendo el rigor de la evaluación.' }
      ],

      relatedTitle: 'Explorar Otros Servicios de Evaluación',
      relatedServices: [
        { title: 'Evaluaciones de Talento a Medida', desc: 'Diseño personalizado para resultados precisos', page: 'AssessmentCustomTalent', color: 'blue' },
        { title: 'Análisis de Comportamiento', desc: 'Comprende las motivaciones e impulsores', page: 'AssessmentBehavioral', color: 'green' },
        { title: 'Competencias de Liderazgo', desc: 'Desarrolla líderes actuales y futuros', page: 'AssessmentLeadershipCompetency', color: 'purple' }
      ],

      ctaTitle: '¿Listo para Comenzar?',
      ctaText: 'Contáctenos para diseñar un centro de evaluación personalizado que revele el verdadero potencial del talento.',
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
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/68234f001_image.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/85 via-orange-800/80 to-orange-900/85"></div>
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
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50/50 hover:shadow-sm hover:scale-[1.02] transition-all duration-300">
                <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-orange-600" />
                </div>
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simulations & Exercises */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">{t.simulationsTitle}</h2>
          <p className="text-lg text-gray-700 mb-12 text-center max-w-3xl mx-auto">{t.simulationsText}</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {t.simulations.map((simulation, index) => {
              const [isOpen, setIsOpen] = React.useState(false);
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-xl hover:shadow-orange-500/10 hover:border-orange-300 hover:scale-[1.02] transition-all duration-300 overflow-hidden">
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-lg">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900">{simulation.name}</h3>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                    <p className="text-gray-700 leading-relaxed">{simulation.description}</p>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="px-6 pb-6 border-t border-gray-100 pt-4">
                      <p className="text-sm font-semibold text-gray-700 mb-2">{language === 'en' ? 'Evaluates:' : 'Evalúa:'}</p>
                      <div className="space-y-2">
                        {simulation.evaluates.map((skill, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-600">{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process & Methodology */}
      <section className="py-20 bg-gradient-to-br from-orange-50/30 to-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">{t.processTitle}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-orange-500 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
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
              <div key={index} className="text-center p-6 rounded-xl hover:bg-orange-50/30 hover:shadow-lg hover:shadow-orange-500/10 hover:scale-[1.05] hover:-translate-y-1 transition-all duration-300">
                <div className="text-5xl font-bold text-orange-600 mb-2">{stat.value}</div>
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
      <section className="py-20 bg-gradient-to-br from-orange-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">{t.relatedTitle}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.relatedServices.map((service, index) => (
              <Link
                key={index}
                to={createPageUrl(service.page)}
                className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${service.color}-500 to-${service.color}-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <ChevronRight className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA & Contact Form */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-white">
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
              <Button type="submit" size="lg" className="w-full bg-orange-500 hover:bg-orange-600 text-white">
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