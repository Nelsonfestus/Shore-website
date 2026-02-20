import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronRight, Check, Mail, Phone } from 'lucide-react';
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

export default function AssessmentLeadershipCompetency() {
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
      breadcrumb: ['Home', 'Solutions', 'Talent Assessment', 'Leadership Competency Assessments'],
      heroTitle: 'Leadership Competency Assessments',
      heroSubtitle: 'Develop current and future leaders',
      heroDescription: 'Comprehensive leadership assessments that identify potential, evaluate competencies, and provide actionable development insights for your leadership pipeline.',
      
      overviewTitle: 'Overview & Benefits',
      overviewText: 'Our leadership competency assessments combine personality, cognitive, and behavioral evaluations to provide a complete picture of leadership potential and readiness. Using scientifically validated tools, we help you identify high-potential leaders and create targeted development plans.',
      benefits: [
        'Identify leadership potential early',
        'Assess against your leadership competency model',
        'Predict performance in leadership roles',
        'Create personalized development roadmaps',
        'Support succession planning initiatives'
      ],

      processTitle: 'Our Process & Methodology',
      processSteps: [
        { title: 'Competency Alignment', desc: 'Align assessment framework with your leadership competencies and organizational values.' },
        { title: 'Multi-Method Assessment', desc: 'Deploy personality, cognitive, and 360° feedback tools for comprehensive evaluation.' },
        { title: 'Expert Analysis', desc: 'Certified consultants analyze results and identify development priorities.' },
        { title: 'Development Planning', desc: 'Create actionable development plans with clear milestones and resources.' }
      ],

      impactTitle: 'Impact & Results',
      impactText: 'Organizations using our leadership assessments build stronger leadership pipelines and accelerate leader development.',
      impactStats: [
        { label: 'Improvement in Leadership Readiness', value: '55%' },
        { label: 'Increase in Promotion Success', value: '40%' },
        { label: 'Faster Leadership Development', value: '30%' }
      ],

      journeyTitle: 'The Leader Journey',
      journeyText: 'Leaders receive comprehensive feedback on their strengths, development areas, and leadership style, along with personalized coaching sessions to accelerate their growth and effectiveness.',

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'What tools do you use for leadership assessment?', a: 'We use a combination of Hogan assessments, cognitive evaluations, 360° feedback, and behavioral simulations tailored to leadership contexts.' },
        { q: 'How long does a leadership assessment take?', a: 'Most assessments take 3-4 hours to complete, with feedback sessions scheduled within 1-2 weeks of assessment completion.' },
        { q: 'Can assessments be used for succession planning?', a: 'Absolutely. Our assessments provide critical data for identifying high-potential leaders and planning leadership transitions.' }
      ],

      relatedTitle: 'Explore Other Assessment Services',
      relatedServices: [
        { title: 'Custom Talent Assessments', desc: 'Personalized design for precise results', page: 'AssessmentCustomTalent', color: 'blue' },
        { title: 'Behavioral Analysis', desc: 'Understand motivations and drivers', page: 'AssessmentBehavioral', color: 'green' },
        { title: 'Assessment Centers', desc: 'Real simulations, multidimensional insights', page: 'AssessmentCenters', color: 'orange' }
      ],

      ctaTitle: 'Ready to Get Started?',
      ctaText: 'Contact us to discuss how leadership competency assessments can strengthen your leadership pipeline.',
      formTitle: 'Request a Consultation',
      submitButton: 'Send Request'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Evaluación de Talento', 'Evaluaciones de Competencias de Liderazgo'],
      heroTitle: 'Evaluaciones de Competencias de Liderazgo',
      heroSubtitle: 'Desarrolla líderes actuales y futuros',
      heroDescription: 'Evaluaciones integrales de liderazgo que identifican potencial, evalúan competencias y proporcionan insights accionables de desarrollo para su pipeline de liderazgo.',
      
      overviewTitle: 'Descripción y Beneficios',
      overviewText: 'Nuestras evaluaciones de competencias de liderazgo combinan evaluaciones de personalidad, cognitivas y conductuales para proporcionar una imagen completa del potencial y preparación de liderazgo. Usando herramientas validadas científicamente, le ayudamos a identificar líderes de alto potencial y crear planes de desarrollo específicos.',
      benefits: [
        'Identificar potencial de liderazgo temprano',
        'Evaluar contra su modelo de competencias de liderazgo',
        'Predecir desempeño en roles de liderazgo',
        'Crear hojas de ruta de desarrollo personalizadas',
        'Apoyar iniciativas de planificación de sucesión'
      ],

      processTitle: 'Nuestro Proceso y Metodología',
      processSteps: [
        { title: 'Alineación de Competencias', desc: 'Alinear marco de evaluación con sus competencias de liderazgo y valores organizacionales.' },
        { title: 'Evaluación Multi-Método', desc: 'Desplegar herramientas de personalidad, cognitivas y feedback 360° para evaluación integral.' },
        { title: 'Análisis Experto', desc: 'Consultores certificados analizan resultados e identifican prioridades de desarrollo.' },
        { title: 'Planificación de Desarrollo', desc: 'Crear planes de desarrollo accionables con hitos claros y recursos.' }
      ],

      impactTitle: 'Impacto y Resultados',
      impactText: 'Las organizaciones que utilizan nuestras evaluaciones de liderazgo construyen pipelines de liderazgo más fuertes y aceleran el desarrollo de líderes.',
      impactStats: [
        { label: 'Mejora en Preparación de Liderazgo', value: '55%' },
        { label: 'Aumento en Éxito de Promociones', value: '40%' },
        { label: 'Desarrollo de Liderazgo Más Rápido', value: '30%' }
      ],

      journeyTitle: 'El Recorrido del Líder',
      journeyText: 'Los líderes reciben retroalimentación integral sobre sus fortalezas, áreas de desarrollo y estilo de liderazgo, junto con sesiones de coaching personalizadas para acelerar su crecimiento y efectividad.',

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Qué herramientas utilizan para la evaluación de liderazgo?', a: 'Utilizamos una combinación de evaluaciones Hogan, evaluaciones cognitivas, feedback 360° y simulaciones conductuales adaptadas a contextos de liderazgo.' },
        { q: '¿Cuánto tiempo toma una evaluación de liderazgo?', a: 'La mayoría de las evaluaciones toman 3-4 horas para completarse, con sesiones de retroalimentación programadas dentro de 1-2 semanas después de completar la evaluación.' },
        { q: '¿Se pueden usar las evaluaciones para planificación de sucesión?', a: 'Absolutamente. Nuestras evaluaciones proporcionan datos críticos para identificar líderes de alto potencial y planificar transiciones de liderazgo.' }
      ],

      relatedTitle: 'Explorar Otros Servicios de Evaluación',
      relatedServices: [
        { title: 'Evaluaciones de Talento a Medida', desc: 'Diseño personalizado para resultados precisos', page: 'AssessmentCustomTalent', color: 'blue' },
        { title: 'Análisis de Comportamiento', desc: 'Comprende las motivaciones e impulsores', page: 'AssessmentBehavioral', color: 'green' },
        { title: 'Centros de Evaluación', desc: 'Simulaciones reales, insights multidimensionales', page: 'AssessmentCenters', color: 'orange' }
      ],

      ctaTitle: '¿Listo para Comenzar?',
      ctaText: 'Contáctenos para discutir cómo las evaluaciones de competencias de liderazgo pueden fortalecer su pipeline de liderazgo.',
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
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/1b4c1b617_image.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/85 via-purple-800/80 to-indigo-900/85"></div>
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
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight text-center">{t.overviewTitle}</h2>
          <p className="text-xl text-slate-700 mb-12 leading-relaxed font-light text-center">{t.overviewText}</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {t.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-purple-500/10 hover:border-purple-300 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/25">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <span className="text-slate-700 leading-relaxed pt-1">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process & Methodology */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-purple-50/30 to-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6TTI0IDZjMy4zMSAwIDYgMi42OSA2IDZzLTIuNjkgNi02IDYtNi0yLjY5LTYtNiAyLjY5LTYgNi02eiIgZmlsbD0iIzAwMCIgZmlsbC1vcGFjaXR5PSIuMDIiLz48L2c+PC9zdmc+')] opacity-50"></div>
        <div className="relative max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-16 text-center tracking-tight">{t.processTitle}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.processSteps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 text-white text-3xl font-bold flex items-center justify-center mx-auto mb-6 shadow-xl shadow-purple-500/30 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-purple-500/40 transition-all duration-300">
                  {index + 1}
                  <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-purple-600 transition-colors duration-300">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact & Results */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-8 text-center tracking-tight">{t.impactTitle}</h2>
          <p className="text-xl text-slate-700 mb-16 text-center max-w-3xl mx-auto leading-relaxed font-light">{t.impactText}</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {t.impactStats.map((stat, index) => (
              <div key={index} className="text-center p-8 rounded-2xl bg-white border border-slate-200 shadow-lg hover:shadow-2xl hover:shadow-purple-500/10 hover:border-purple-300 hover:scale-[1.05] hover:-translate-y-2 transition-all duration-300 group">
                <div className="text-6xl font-bold bg-gradient-to-br from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform duration-300">{stat.value}</div>
                <div className="text-slate-700 font-semibold text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate Journey */}
      <section className="py-24 bg-gradient-to-br from-purple-50/30 to-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-12 hover:shadow-2xl transition-shadow duration-500">
            <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">{t.journeyTitle}</h2>
            <p className="text-xl text-slate-700 leading-relaxed font-light">{t.journeyText}</p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center tracking-tight">{t.faqTitle}</h2>
          <div className="space-y-4">
            {t.faqs.map((faq, index) => (
              <FaqItem key={index} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-24 bg-gradient-to-br from-purple-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center tracking-tight">{t.relatedTitle}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.relatedServices.map((service, index) => (
              <Link
                key={index}
                to={createPageUrl(service.page)}
                className="group bg-white rounded-2xl p-8 border border-slate-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${service.color}-500 to-${service.color}-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <ChevronRight className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-purple-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm">{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA & Contact Form */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-purple-50/20 to-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6TTI0IDZjMy4zMSAwIDYgMi42OSA2IDZzLTIuNjkgNi02IDYtNi0yLjY5LTYtNiAyLjY5LTYgNi02eiIgZmlsbD0iIzAwMCIgZmlsbC1vcGFjaXR5PSIuMDIiLz48L2c+PC9zdmc+')] opacity-50"></div>
        <div className="relative max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">{t.ctaTitle}</h2>
            <p className="text-xl text-slate-700 font-light">{t.ctaText}</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-10 backdrop-blur-sm">
            <h3 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">{t.formTitle}</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input 
                  placeholder={language === 'en' ? 'Full Name' : 'Nombre Completo'}
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  required
                  className="h-12 px-4 border-slate-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 rounded-xl"
                />
                <Input 
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="h-12 px-4 border-slate-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 rounded-xl"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <Input 
                  placeholder={language === 'en' ? 'Company' : 'Empresa'}
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="h-12 px-4 border-slate-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 rounded-xl"
                />
                <Input 
                  type="tel"
                  placeholder={language === 'en' ? 'Phone' : 'Teléfono'}
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="h-12 px-4 border-slate-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 rounded-xl"
                />
              </div>
              <Textarea 
                placeholder={language === 'en' ? 'Tell us about your needs...' : 'Cuéntanos sobre tus necesidades...'}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="min-h-[140px] px-4 py-3 border-slate-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 rounded-xl resize-none"
              />
              <Button type="submit" size="lg" className="w-full h-14 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white font-semibold text-lg shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300 rounded-xl">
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