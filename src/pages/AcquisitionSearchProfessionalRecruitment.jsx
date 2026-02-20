import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Calendar, Download, Users } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function AcquisitionSearchProfessionalRecruitment() {
  const { language, toggleLanguage } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const content = {
    hero: {
      title: { en: 'Professional Recruitment', es: 'Reclutamiento Profesional' },
      subtitle: { en: 'Specialist talent, hired fast with proven fit', es: 'Talento especialista, contratado rápido con ajuste comprobado' },
      ctaPrimary: { en: 'Get a Shortlist', es: 'Solicitar Terna' },
      ctaSecondary: { en: 'Talk to a Recruiter', es: 'Hablar con un Reclutador' }
    },
    header: {
      contact: { en: 'Contact', es: 'Contacto' }
    },
    proof: [
      { en: '1,500+ specialist placements annually', es: '1,500+ colocaciones especializadas anualmente' },
      { en: '96% client satisfaction', es: '96% satisfacción del cliente' },
      { en: 'All functions: Ops, Sales, Marketing, Finance, HR, Tech', es: 'Todas las funciones: Ops, Ventas, Marketing, Finanzas, RRHH, Tecnología' }
    ],
    whoFor: {
      title: { en: "Who It's For", es: 'Para Quién Es' },
      items: [
        { en: 'High-growth companies scaling their teams', es: 'Empresas de alto crecimiento escalando sus equipos' },
        { en: 'Established firms replacing critical mid-level roles', es: 'Empresas establecidas reemplazando roles críticos de nivel medio' },
        { en: 'Organizations building new functions or divisions', es: 'Organizaciones construyendo nuevas funciones o divisiones' },
        { en: 'Companies needing functional specialists quickly', es: 'Empresas que necesitan especialistas funcionales rápidamente' }
      ]
    },
    benefits: {
      title: { en: 'Key Benefits', es: 'Beneficios Clave' },
      items: [
        { en: 'Industry-specialized recruiters with deep market knowledge', es: 'Reclutadores especializados por industria con profundo conocimiento del mercado' },
        { en: 'Cultural fit focus beyond technical skills', es: 'Enfoque en ajuste cultural más allá de habilidades técnicas' },
        { en: 'Comprehensive competency assessment', es: 'Evaluación integral de competencias' },
        { en: 'Market intelligence and compensation benchmarking included', es: 'Inteligencia de mercado y benchmarking de compensación incluidos' },
        { en: 'Average 3-5 week timeline to finalist slate', es: 'Promedio de 3-5 semanas para lista de finalistas' }
      ]
    },
    process: {
      title: { en: 'Our Process', es: 'Nuestro Proceso' },
      steps: [
        { en: 'Role scoping & market analysis', es: 'Alcance del rol y análisis de mercado' },
        { en: 'Targeted candidate sourcing', es: 'Búsqueda dirigida de candidatos' },
        { en: 'Assessment & finalist presentation', es: 'Evaluación y presentación de finalistas' },
        { en: 'Offer support & onboarding', es: 'Apoyo en oferta e integración' }
      ]
    },
    caseStudy: {
      title: { en: 'Success Story', es: 'Historia de Éxito' },
      text: { en: 'Placed VP of Operations for manufacturing scale-up in 21 days with 98% culture fit score and ongoing high performance.', es: 'Colocamos VP de Operaciones para scale-up de manufactura en 21 días con 98% de ajuste cultural y alto desempeño continuo.' }
    },
    form: {
      title: { en: 'Find Your Next Specialist', es: 'Encuentra tu Próximo Especialista' },
      name: { en: 'Full Name', es: 'Nombre Completo' },
      email: { en: 'Email', es: 'Correo Electrónico' },
      phone: { en: 'Phone', es: 'Teléfono' },
      message: { en: 'Tell us about your hiring needs', es: 'Cuéntenos sobre sus necesidades de contratación' },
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
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {content.hero.title[language]}
          </h1>
          <p className="text-2xl text-amber-400 mb-8 font-semibold">
            {content.hero.subtitle[language]}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold px-8"
              onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
              data-cta="primary"
              data-intent="request_shortlist"
            >
              {content.hero.ctaPrimary[language]}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white/20 text-white hover:bg-white/10"
              onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
              data-cta="secondary"
              data-intent="speak_recruiter"
            >
              <Users className="w-5 h-5 mr-2" />
              {content.hero.ctaSecondary[language]}
            </Button>
          </div>
        </div>
      </section>

      {/* Proof Points */}
      <section className="py-12 px-6 bg-[#0F1B2E] border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {content.proof.map((item, index) => (
              <div key={index}>
                <div className="text-3xl font-bold text-amber-400 mb-2">✓</div>
                <p className="text-gray-300">{item[language]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            {content.whoFor.title[language]}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {content.whoFor.items.map((item, index) => (
              <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-white/5 border border-white/10">
                <CheckCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-gray-300">{item[language]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-6 bg-[#0F1B2E]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            {content.benefits.title[language]}
          </h2>
          <div className="space-y-4">
            {content.benefits.items.map((item, index) => (
              <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-gradient-to-r from-amber-500/10 to-transparent border-l-2 border-amber-500">
                <CheckCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-gray-300">{item[language]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            {content.process.title[language]}
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {content.process.steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {index + 1}
                </div>
                <p className="text-gray-300">{step[language]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-16 px-6 bg-[#0F1B2E]">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 border-2 border-amber-500/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                {content.caseStudy.title[language]}
              </h3>
              <p className="text-gray-300 text-lg italic">
                "{content.caseStudy.text[language]}"
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            {content.form.title[language]}
          </h2>
          
          <Card className="bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 border-2 border-white/10 mb-8">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  placeholder={content.form.name[language]}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 h-12"
                />
                <Input
                  type="email"
                  placeholder={content.form.email[language]}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 h-12"
                />
                <Input
                  type="tel"
                  placeholder={content.form.phone[language]}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 h-12"
                />
                <Textarea
                  placeholder={content.form.message[language]}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={4}
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 resize-none"
                />
                <Button 
                  type="submit" 
                  className="w-full bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold h-12"
                >
                  {content.form.submit[language]}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="text-center">
            <p className="text-gray-400 mb-4">{content.form.or[language]}</p>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-gray-900"
            >
              <Calendar className="w-5 h-5 mr-2" />
              {content.form.calendar[language]}
            </Button>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          <p>© 2024 The Shore Group. {content.footer.copyright[language]}</p>
        </div>
      </footer>
    </div>
  );
}