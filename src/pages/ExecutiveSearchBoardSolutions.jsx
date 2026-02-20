import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Calendar, Download, ArrowRight } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function ExecutiveSearchBoardSolutions() {
  const { language, toggleLanguage } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const content = {
    hero: {
      title: { en: 'Board Solutions', es: 'Soluciones para Consejo' },
      subtitle: { en: 'Build effective, diverse boards with governance excellence', es: 'Consejos efectivos y diversos, con excelencia en gobernanza' },
      ctaPrimary: { en: 'Book Consultation', es: 'Agendar Consulta' },
      ctaSecondary: { en: 'View Case Studies', es: 'Ver Casos' },
      ctaDownload: { en: 'Download Brief', es: 'Descargar Brief' }
    },
    header: {
      contact: { en: 'Contact', es: 'Contacto' }
    },
    proof: [
      { en: '200+ board placements', es: '200+ colocaciones en Consejos' },
      { en: 'Diverse slate commitment', es: 'Compromiso con listas diversas' },
      { en: 'Governance expertise across 15+ industries', es: 'Expertise en gobernanza en 15+ industrias' }
    ],
    whoFor: {
      title: { en: "Who It's For", es: 'Para Quién Es' },
      items: [
        { en: 'Companies preparing for IPO or major fundraising', es: 'Empresas preparándose para IPO o recaudación mayor' },
        { en: 'Boards seeking specific expertise or diversity', es: 'Consejos buscando expertise específico o diversidad' },
        { en: 'Organizations needing governance advisory', es: 'Organizaciones necesitando asesoría en gobernanza' }
      ]
    },
    benefits: {
      title: { en: 'Key Benefits', es: 'Beneficios Clave' },
      items: [
        { en: 'Independent director focus', es: 'Enfoque en directores independientes' },
        { en: 'Governance & succession expertise', es: 'Expertise en gobernanza y sucesión' },
        { en: 'DEI commitment with diverse slates', es: 'Compromiso DEI con listas diversas' },
        { en: 'Board effectiveness consulting available', es: 'Consultoría de efectividad de Consejo disponible' },
        { en: 'Strategic fit assessment', es: 'Evaluación de ajuste estratégico' }
      ]
    },
    process: {
      title: { en: 'Our Process', es: 'Nuestro Proceso' },
      steps: [
        { en: 'Governance needs assessment', es: 'Evaluación de necesidades de gobernanza' },
        { en: 'Targeted director search', es: 'Búsqueda dirigida de directores' },
        { en: 'Board fit evaluation', es: 'Evaluación de ajuste a Consejo' },
        { en: 'Integration & onboarding support', es: 'Apoyo de integración e incorporación' }
      ]
    },
    caseStudy: {
      title: { en: 'Success Story', es: 'Historia de Éxito' },
      text: { en: 'Built diverse 7-member board for pre-IPO tech company in 90 days with 100% retention through IPO.', es: 'Construimos Consejo diverso de 7 miembros para empresa tech pre-IPO en 90 días con 100% retención hasta IPO.' }
    },
    form: {
      title: { en: 'Start Your Search', es: 'Inicie su Búsqueda' },
      name: { en: 'Full Name', es: 'Nombre Completo' },
      email: { en: 'Email', es: 'Correo Electrónico' },
      phone: { en: 'Phone', es: 'Teléfono' },
      message: { en: 'Tell us about your needs', es: 'Cuéntenos sobre sus necesidades' },
      submit: { en: 'Submit', es: 'Enviar' },
      or: { en: 'Or', es: 'O' },
      calendar: { en: 'Book a Call Now', es: 'Agendar Llamada Ahora' }
    },
    footer: {
      copyright: { en: 'All rights reserved.', es: 'Todos los derechos reservados.' }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(language === 'en' ? 'Thank you! We will contact you within 24 hours.' : '¡Gracias! Le contactaremos en 24 horas.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">
      {/* Minimal Header */}
      <header className="border-b border-white/10 bg-[#0e1726]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to={createPageUrl('Home')} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
              <span className="text-gray-900 font-bold text-xl">S</span>
            </div>
            <span className="text-white font-bold text-xl">The Shore Group</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={toggleLanguage} className="text-gray-300">
              {language.toUpperCase()}
            </Button>
            <Button className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold">
              {content.header.contact[language]}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {content.hero.title[language]}
          </h1>
          <p className="text-2xl text-gray-300 mb-8 font-light">
            {content.hero.subtitle[language]}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button 
              size="lg" 
              className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold px-8"
              onClick={() => navigate(createPageUrl('Home') + '#contact')}
              data-cta="primary"
              data-intent="consultation"
            >
              <Calendar className="w-5 h-5 mr-2" />
              {content.hero.ctaPrimary[language]}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white/20 text-white hover:bg-white/10"
              onClick={() => navigate(createPageUrl('CaseStudies'))}
              data-cta="secondary"
              data-intent="case_studies"
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              {content.hero.ctaSecondary[language]}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white/20 text-white hover:bg-white/10"
            >
              <Download className="w-5 h-5 mr-2" />
              {content.hero.ctaDownload[language]}
            </Button>
          </div>

          {/* Proof Points */}
          <div className="grid md:grid-cols-3 gap-6">
            {content.proof.map((point, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <CheckCircle className="w-8 h-8 text-amber-400 mx-auto mb-3" />
                <p className="text-white font-semibold">{point[language]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-16 bg-[#0F1B2E] border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            {content.whoFor.title[language]}
          </h2>
          <div className="space-y-4">
            {content.whoFor.items.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <ArrowRight className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-300">{item[language]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            {content.benefits.title[language]}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {content.benefits.items.map((benefit, idx) => (
              <Card key={idx} className="bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 border-2 border-white/10">
                <CardContent className="p-6 flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                  <span className="text-gray-300">{benefit[language]}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-[#0F1B2E] border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            {content.process.title[language]}
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {content.process.steps.map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 rounded-full bg-amber-500 text-gray-900 font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {idx + 1}
                </div>
                <p className="text-white font-semibold">{step[language]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Card className="bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 border-2 border-amber-500/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">{content.caseStudy.title[language]}</h3>
              <p className="text-xl text-gray-300">{content.caseStudy.text[language]}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-to-b from-[#0F1B2E] to-[#0A1628]">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            {content.form.title[language]}
          </h2>
          <Card className="bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 border-2 border-white/10">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  placeholder={content.form.name[language]}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-white/5 border-white/10 text-white h-12"
                />
                <Input
                  type="email"
                  placeholder={content.form.email[language]}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-white/5 border-white/10 text-white h-12"
                />
                <Input
                  type="tel"
                  placeholder={content.form.phone[language]}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-white/5 border-white/10 text-white h-12"
                />
                <Textarea
                  placeholder={content.form.message[language]}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="bg-white/5 border-white/10 text-white resize-none"
                />
                <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold h-12">
                  {content.form.submit[language]}
                </Button>
              </form>
              <div className="text-center mt-6">
                <p className="text-gray-400 mb-4">{content.form.or[language]}</p>
                <Button variant="outline" className="w-full border-2 border-white/20 text-white hover:bg-white/10">
                  <Calendar className="w-5 h-5 mr-2" />
                  {content.form.calendar[language]}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400 text-sm">
          <p>© 2024 The Shore Group. {content.footer.copyright[language]}</p>
        </div>
      </footer>
    </div>
  );
}