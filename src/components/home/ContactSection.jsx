import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function ContactSection() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    roleLevel: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const content = {
    en: {
      title: 'Request a Consultation',
      subtitle: 'Tell us about your needs and we\'ll create a customized solution.',
      fullName: 'Full Name',
      email: 'Email',
      company: 'Company',
      phone: 'Phone',
      roleLevel: 'Your Role',
      rolePlaceholder: 'e.g., CEO, HR Manager, Founder',
      message: 'How can we help?',
      submit: 'Submit Request',
      preferTalk: 'Prefer to Talk?'
    },
    es: {
      title: 'Agenda tu consulta ejecutiva',
      subtitle: 'Cuéntanos sobre tus necesidades y crearemos una solución a la medida.',
      fullName: 'Nombre Completo',
      email: 'Correo Electrónico',
      company: 'Empresa',
      phone: 'Teléfono',
      roleLevel: 'Tu Puesto',
      rolePlaceholder: 'ej., CEO, Gerente de RRHH, Fundador',
      message: '¿Cómo podemos ayudarte?',
      submit: 'Enviar Solicitud',
      preferTalk: '¿Prefieres hablar?'
    }
  };

  const t = content[language];
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    
    try {
      await fetch('https://formsubmit.co/auren22@gmail.com', {
        method: 'POST',
        body: formData,
      });
      
      setIsSubmitted(true);
      e.target.reset();
    } catch (error) {
      alert(language === 'en' ? 'Failed to send message. Please try again.' : 'Error al enviar el mensaje. Intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {t.title}
            </h2>
            <p className="text-gray-600 mb-8">
              {t.subtitle}
            </p>

            {isSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {language === 'en' ? 'Thank you!' : '¡Gracias!'}
                </h3>
                <p className="text-gray-600 mb-6">
                  {language === 'en' 
                    ? "We've received your message and will get back to you shortly." 
                    : 'Hemos recibido tu mensaje y nos pondremos en contacto pronto.'}
                </p>
                <Button 
                  onClick={() => setIsSubmitted(false)}
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                >
                  {language === 'en' ? 'Send another message' : 'Enviar otro mensaje'}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_subject" value="New Homepage Form Submission" />
                <input type="hidden" name="_cc" value="info@shore.com.mx" />
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1.5 block">{t.fullName}</label>
                  <Input 
                   name="full_name"
                   className="bg-white border-gray-200 text-gray-900 h-11"
                   required
                  />
                </div>
                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1.5 block">{t.email}</label>
                  <Input 
                   name="email"
                   type="email"
                   className="bg-white border-gray-200 text-gray-900 h-11"
                   required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1.5 block">{t.company}</label>
                  <Input 
                   name="company"
                   className="bg-white border-gray-200 text-gray-900 h-11"
                  />
                </div>
                <div>
                  <label className="text-gray-700 text-sm font-medium mb-1.5 block">{t.phone}</label>
                  <Input 
                   name="phone"
                   type="tel"
                   className="bg-white border-gray-200 text-gray-900 h-11"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-700 text-sm font-medium mb-1.5 block">{t.roleLevel}</label>
                <Input 
                 name="role_level"
                 placeholder={t.rolePlaceholder}
                 className="bg-white border-gray-200 text-gray-900 h-11 placeholder:text-gray-400"
                />
              </div>

              <div>
                <label className="text-gray-700 text-sm font-medium mb-1.5 block">{t.message}</label>
                <Textarea 
                 name="message"
                 className="bg-white border-gray-200 text-gray-900 min-h-[100px]"
                 required
                />
              </div>

              <Button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold h-12 text-base rounded-lg"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    {language === 'en' ? 'Sending...' : 'Enviando...'}
                  </div>
                ) : (
                  <>
                    <Mail className="w-4 h-4 mr-2" />
                    {t.submit}
                  </>
                )}
              </Button>
            </form>
            )}
          </div>

          {/* Right Side - Image and Contact Info */}
          <div className="space-y-5">
            <div className="rounded-2xl overflow-hidden shadow-lg bg-gray-100">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/000954664_image.png"
                alt="Executive consultation"
                className="w-full h-[280px] object-contain"
              />
            </div>

            <div className="bg-[#0F1B2E] rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">{t.preferTalk}</h3>
              <div className="space-y-3">
                <a href="tel:+525563267800" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                  <div className="w-9 h-9 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-blue-400" />
                  </div>
                  <span>+52 (55) 6326 7800</span>
                </a>
                <a href="mailto:info@shore.com.mx" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                  <div className="w-9 h-9 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-blue-400" />
                  </div>
                  <span>info@shore.com.mx</span>
                </a>
                <div className="flex items-start gap-3 text-gray-300">
                  <div className="w-9 h-9 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-sm leading-relaxed">
                    Pedregal 24 Piso 2 - 210<br />
                    Col. Lomas de Chapultepec<br />
                    11040 CDMX, Mexico
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}