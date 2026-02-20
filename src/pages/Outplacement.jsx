import React, { useState, useEffect, useRef } from 'react';
import StickyCTABar from '../components/conversion/StickyCTABar';
import WhatsAppFloatButton from '../components/conversion/WhatsAppFloatButton';
import { Helmet } from 'react-helmet-async';

// FAQ Accordion Item Component
function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48' : 'max-h-0'}`}>
        <p className="px-5 pb-5 text-gray-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { ArrowLeft, ArrowUpRight, Shield, Users, TrendingUp, Award, Phone, Mail, Check, Briefcase, Lightbulb, Umbrella, Target, Cpu, FileText, GraduationCap, Crosshair, MessageCircle, Star, Quote, ChevronDown, Zap, ChevronRight, Link2, Settings } from 'lucide-react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';

// Animated Counter Component
function AnimatedCounter({ end, suffix = '', duration = 2500 }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTime;
          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  const formatNumber = (num) => {
    if (num >= 1000) return num.toLocaleString();
    return num;
  };

  return <span ref={ref}>{formatNumber(count)}{suffix}</span>;
}

// Benefit Accordion Component
function BenefitItem({ icon: Icon, title, description }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="text-center">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex flex-col items-center cursor-pointer group"
      >
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
          <Icon className="w-8 h-8 text-blue-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors flex items-center gap-2 justify-center">
          {title}
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </h3>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48 mt-2' : 'max-h-0'}`}>
        <p className="text-gray-600 text-sm leading-relaxed px-2">{description}</p>
      </div>
    </div>
  );
}

export default function Outplacement() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (location.hash === '#contact-form') {
      const element = document.getElementById('contact-form');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.hash]);

  const metaDescription = language === 'es'
    ? 'Shore México: Outplacement y transición de carrera para toda tu organización. Protege tu marca y reduce riesgos legales. 25+ años de experiencia en outplacement.'
    : 'Shore Mexico: Outplacement & career transition across your entire organization. Protect your brand, reduce legal risks. 25+ years of experience in outplacement.';

  const content = {
    en: {
      backButton: 'Back to Home',
      heroTitle: 'Outplacement | Career Transition',
      heroSubtitle: 'Dignified transitions that protect your brand and empower your people to thrive in their next chapter.',
      getStarted: 'Schedule Consultation',
      servicesTitle: 'Outplacement Solutions for Every Level',
      servicesSubtitle: 'Tailored programs for every level of your organization',
      whyChooseTitle: 'Why Choose Our Outplacement Services',
      transitionQuote: 'Every transition is an opportunity for growth',
      formTitle: 'Request a Consultation',
      formSubtitle: "Tell us about your transition needs and we'll create a customized solution.",
      preferToTalk: 'Prefer to Talk?',
      submitButton: 'Submit Request',
      responseTime: 'We respond within 24 hours',
      services: [
        {
          title: 'Executive Outplacement',
          tier: 'EXECUTIVE PRIVATE',
          tagline: 'Elite service for senior leaders',
          description: 'Personalized 1-on-1 support for C-suite and senior leaders.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/4d0088f43_image.png',
          commitments: ['Unlimited coaching sessions', '24-hour response time guarantee', 'Named senior executive coach'],
          features: ['C-suite network access', 'Confidential search process', 'Board positioning support'],
          tierColor: 'from-amber-400 to-amber-500'
        },
        {
          title: 'Professional & Manager Outplacement',
          tier: 'ACCELERATE',
          tagline: 'Personalized coaching for career success',
          description: 'Tailored career transition support for mid-level professionals and managers.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/cffa1f745_unnamed.jpg',
          commitments: ['Resume delivered in 5 business days', 'Weekly 1-on-1 coaching sessions', 'LinkedIn profile optimized'],
          features: ['Dedicated career coach', 'Personalized support plan', 'Flexible engagement model'],
          tierColor: 'from-teal-400 to-teal-500'
        },
        {
          title: 'Group Outplacement Programs',
          tier: 'FOCUS',
          tagline: 'Essential support for career transitions',
          description: 'Scalable programs for workforce restructuring and mass career transitions.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/872c5e376_image.png',
          commitments: ['Program launch in 72 hours', 'Scalable for 10-1000+ employees', 'Weekly group sessions included'],
          features: ['Group workshops & webinars', 'Peer support community', 'Job matching platform'],
          tierColor: 'from-blue-400 to-blue-500'
        }
      ],
      benefits: [
        { icon: Shield, title: 'Protect Your Brand', desc: 'Maintain positive employer reputation and reduce legal risks during transitions.' },
        { icon: Users, title: 'Support Your People', desc: 'Employees land faster with expert coaching and personalized support.' },
        { icon: TrendingUp, title: 'Boost Morale', desc: 'Remaining employees feel secure knowing the company cares for departing colleagues.' },
        { icon: Award, title: 'Proven Methodology', desc: '25+ years of experience in outplacement with proprietary tools and global network access.' },
        { icon: Cpu, title: 'AI-Powered Platform', desc: 'Shore Career Hub integrates AI tools for resume building, skills development, job matching, and career coaching - all in one seamless ecosystem.' },
        { icon: Link2, title: 'Direct Employer Connections', desc: 'We proactively connect candidates with employers, streamlining the job search process and opening doors to new opportunities.' },
        { icon: Settings, title: 'Tailored Programs for Diverse Needs', desc: 'Our programs are customized to fit individual career goals and diverse professional backgrounds, ensuring relevant and effective support.' }
      ]
    },
    es: {
      backButton: 'Volver al Inicio',
      heroTitle: 'Outplacement | Transición de Carrera',
      heroSubtitle: 'Transiciones dignas que protegen tu marca y empoderan a tu gente para prosperar en su próximo capítulo.',
      getStarted: 'Agendar Consulta',
      servicesTitle: 'Soluciones de Outplacement para Cada Nivel',
      servicesSubtitle: 'Programas adaptados para cada nivel de tu organización',
      whyChooseTitle: 'Por Qué Elegirnos',
      transitionQuote: 'Cada transición es una oportunidad de crecimiento',
      formTitle: 'Solicitar una Consulta',
      formSubtitle: 'Cuéntanos sobre tus necesidades de transición y crearemos una solución personalizada.',
      preferToTalk: '¿Prefieres Hablar?',
      submitButton: 'Enviar Solicitud',
      responseTime: 'Respondemos en 24 horas',
      services: [
        {
          title: 'Outplacement Ejecutivo',
          tier: 'EJECUTIVO PRIVADO',
          tagline: 'Servicio élite para líderes senior',
          description: 'Apoyo personalizado 1 a 1 para C-suite y líderes senior.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/4d0088f43_image.png',
          commitments: ['Sesiones de coaching ilimitadas', 'Garantía de respuesta en 24 horas', 'Coach ejecutivo senior asignado'],
          features: ['Acceso a red C-suite', 'Proceso de búsqueda confidencial', 'Posicionamiento en consejos'],
          tierColor: 'from-amber-400 to-amber-500'
        },
        {
          title: 'Outplacement Profesional y Gerencial',
          tier: 'ACELERA',
          tagline: 'Coaching personalizado para el éxito profesional',
          description: 'Apoyo de transición de carrera para profesionales y gerentes de nivel medio.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/cffa1f745_unnamed.jpg',
          commitments: ['CV entregado en 5 días hábiles', 'Sesiones 1-a-1 semanales de coaching', 'Perfil de LinkedIn optimizado'],
          features: ['Coach de carrera dedicado', 'Plan de apoyo personalizado', 'Modelo de compromiso flexible'],
          tierColor: 'from-teal-400 to-teal-500'
        },
        {
          title: 'Programas de Outplacement Grupal',
          tier: 'ENFOQUE',
          tagline: 'Apoyo esencial para transiciones profesionales',
          description: 'Programas escalables para reestructuración de personal y transiciones de carrera masivas.',
          image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/872c5e376_image.png',
          commitments: ['Lanzamiento en 72 horas', 'Escalable de 10 a 1000+ empleados', 'Sesiones grupales semanales incluidas'],
          features: ['Talleres y webinars grupales', 'Comunidad de apoyo entre pares', 'Plataforma de matching de empleos'],
          tierColor: 'from-blue-400 to-blue-500'
        }
      ],
      benefits: [
        { icon: Shield, title: 'Protege Tu Marca', desc: 'Mantén una reputación positiva como empleador y reduce riesgos legales durante las transiciones.' },
        { icon: Users, title: 'Apoya a Tu Gente', desc: 'Los empleados consiguen trabajo más rápido con coaching experto y apoyo personalizado.' },
        { icon: TrendingUp, title: 'Mejora la Moral', desc: 'Los empleados restantes se sienten seguros sabiendo que la empresa cuida a los colegas que parten.' },
        { icon: Award, title: 'Metodología Probada', desc: '25+ años de experiencia en outplacement con herramientas propietarias y acceso a red global.' },
        { icon: Cpu, title: 'Plataforma con IA', desc: 'Shore Career Hub integra herramientas de IA para creación de CV, desarrollo de habilidades, matching de empleos y coaching de carrera - todo en un ecosistema integrado.' },
        { icon: Link2, title: 'Conexiones Directas con Empleadores', desc: 'Conectamos proactivamente a candidatos con empleadores, agilizando el proceso de búsqueda de empleo y abriendo puertas a nuevas oportunidades.' },
        { icon: Settings, title: 'Programas Adaptados a Necesidades Diversas', desc: 'Nuestros programas se personalizan para ajustarse a objetivos de carrera individuales y diversos perfiles profesionales, garantizando apoyo relevante y efectivo.' }
      ]
    }
  };

  const t = content[language];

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
    <div className="min-h-screen bg-[#0A1628]">
      <Helmet>
        <title>Outplacement - SHORE</title>
        <meta name="description" content="Servicios de outplacement en México con 65+ años de experiencia. Programas ejecutivos, profesionales y grupales. Coaching personalizado, recolocación y protección de marca corporativa." />
        <meta property="og:title" content={language === 'es' ? 'Shore - Outplacement' : 'Shore - Outplacement'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Outplacement' : 'Shore - Outplacement'} />
        <meta name="twitter:description" content={metaDescription} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": "SHORE Outplacement México",
            "description": "Servicios de outplacement y transición de carrera en México. Programas ejecutivos, profesionales y grupales.",
            "url": "https://shore.com.mx/outplacement",
            "telephone": "+52-55-6326-7800",
            "email": "info@shore.com.mx",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Ciudad de México",
              "addressRegion": "CDMX",
              "addressCountry": "MX"
            },
            "areaServed": {
              "@type": "Country",
              "name": "México"
            },
            "serviceType": ["Outplacement", "Career Transition", "Recolocación de Personal", "Desvinculación de Personal"],
            "foundingDate": "1960"
          })}
        </script>
      </Helmet>

      {/* Conversion Optimization Components */}
      <StickyCTABar scrollThreshold={600} />
      <WhatsAppFloatButton phoneNumber="525559667342" />

      {/* Hero Section - Full Bleed Image with Ken Burns + Premium Effects */}
      <div className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <style>{`
          @keyframes kenBurnsSlow {
            0% { transform: scale(1.05) translate(0, 0); }
            50% { transform: scale(1.12) translate(-0.5%, -0.5%); }
            100% { transform: scale(1.05) translate(0, 0); }
          }
          @keyframes shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100vh) translateX(20px); opacity: 0; }
          }
        `}</style>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2940&auto=format&fit=crop')`,
            animation: 'kenBurnsSlow 25s ease-in-out infinite',
          }}
        />
        
        {/* Premium layered overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/50 via-[#0A1628]/30 to-[#0A1628]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/40 via-transparent to-[#0A1628]/40" />
        
        {/* Vignette effect */}
        <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 200px 80px rgba(10, 22, 40, 0.6)' }} />
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/20"
              style={{
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                left: `${Math.random() * 100}%`,
                bottom: `-10px`,
                animation: `float ${15 + Math.random() * 20}s linear infinite`,
                animationDelay: `${Math.random() * 15}s`
              }}
            />
          ))}
        </div>
        
        {/* Animated gradient shimmer */}
        <div 
          className="absolute inset-0 opacity-20" 
          style={{ 
            background: 'linear-gradient(45deg, transparent 30%, rgba(59, 130, 246, 0.15) 50%, transparent 70%)', 
            backgroundSize: '200% 200%',
            animation: 'shimmer 8s ease-in-out infinite'
          }} 
        />
        
        {/* Subtle accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        


        <div className="relative z-10 text-center px-6 max-w-4xl">
            {/* Premium title with refined typography */}
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-8 leading-[1.1] tracking-[-0.02em]"
              style={{ 
                textShadow: '0 6px 80px rgba(0,0,0,0.9), 0 4px 40px rgba(0,0,0,0.7), 0 2px 15px rgba(0,0,0,0.5), 0 0 150px rgba(59,130,246,0.25)',
                fontFeatureSettings: '"kern" 1, "liga" 1'
              }}
            >
              {t.heroTitle}
            </h1>
            <p 
              className="text-lg md:text-xl text-white/95 mb-14 mt-2 max-w-2xl mx-auto leading-relaxed font-medium uppercase"
              style={{ 
                textShadow: '0 4px 50px rgba(0,0,0,0.9), 0 2px 20px rgba(0,0,0,0.7), 0 1px 8px rgba(0,0,0,0.5)',
                letterSpacing: '0.2em'
              }}
            >
              {t.heroSubtitle}
            </p>
            <div className="flex justify-center">
                            <Button 
                              size="lg"
                              className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-10 py-6 text-base tracking-wide shadow-2xl shadow-blue-500/30 transition-all duration-500 rounded-full hover:scale-[1.03] hover:shadow-blue-500/40"
                              onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
                            >
                              {t.getStarted}
                            </Button>
                          </div>
          </div>
      </div>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-slate-100 via-slate-50 to-white relative overflow-hidden">
        {/* Subtle background */}
        <div 
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2944&auto=format&fit=crop")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(100%)'
          }}
        />
        
        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-100/40 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: 90, suffix: '%+', labelEN: 'Placement Success', labelES: 'Éxito en Colocación', subEN: 'Participants land new roles within 6 months', subES: 'Participantes consiguen empleo en 6 meses' },
              { value: 8, suffix: '-12', labelEN: 'Weeks Average', labelES: 'Semanas Promedio', subEN: 'Time to placement', subES: 'Tiempo promedio de colocación' },
              { value: 60, suffix: 'K+', labelEN: 'Professionals Transitioned', labelES: 'Profesionales en Transición', subEN: 'Executives & professionals successfully placed', subES: 'Ejecutivos y profesionales colocados exitosamente' },
              { value: 90, suffix: '-Day', labelEN: 'Support', labelES: 'Apoyo', subEN: 'Post-placement continued support', subES: 'Apoyo continuo post-colocación' }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color: '#F97316' }}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2500} />
                </div>
                <div className="text-blue-600 text-sm font-medium tracking-wide uppercase">
                  {language === 'en' ? stat.labelEN : stat.labelES}
                </div>
                {stat.subEN && (
                  <div className="text-gray-400 text-xs mt-1">
                    {language === 'en' ? stat.subEN : stat.subES}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By Section - Hidden until real logos are available
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-gray-400 text-sm uppercase tracking-wider mb-8">
            {language === 'en' ? 'Trusted by Leading Organizations' : 'Organizaciones Líderes Confían en Nosotros'}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div 
                key={num}
                className="w-28 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 text-xs font-medium grayscale opacity-60 hover:opacity-80 transition-opacity"
              >
                {language === 'en' ? `Company ${num}` : `Empresa ${num}`}
              </div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Why Choose Us - Light Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-8">
            {t.whyChooseTitle}
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto text-center mb-16">
            {language === 'es' 
              ? 'Shore es una de las principales empresas de outplacement en México, con más de 25 años de experiencia en servicios de recolocación de personal y transición de carrera. Nuestros programas de outplacement corporativo protegen tu marca empleadora mientras transformamos transiciones difíciles en oportunidades de crecimiento para tus colaboradores.'
              : 'Shore is one of the leading outplacement companies in Mexico, with over 25 years of experience in career transition and workforce outplacement services. Our corporate outplacement programs protect your employer brand while transforming difficult transitions into growth opportunities for your people.'}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:flex lg:flex-wrap lg:justify-center">
            {t.benefits.map((benefit, index) => (
              <div key={index} className="lg:w-[calc(25%-1.125rem)]">
                <BenefitItem
                  icon={benefit.icon}
                  title={benefit.title}
                  description={benefit.desc}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - Cards with Images */}
      <section id="services" className="py-24 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t.servicesTitle}
            </h2>
            <p className="text-gray-400 text-lg">
              {t.servicesSubtitle}
            </p>
          </div>

          <div className="flex justify-center">
                          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl">
                            {t.services.map((service, index) => {
                              const pageRoutes = [
                                'OutplacementEjecutivo',
                                'OutplacementProfessional',
                                'OutplacementGrupal'
                              ];
                              return (
                              <Link
                                key={index}
                                to={createPageUrl(pageRoutes[index])}
                                className="group bg-[#0A1628] border border-white/10 rounded-2xl overflow-hidden hover:border-blue-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300 cursor-pointer flex flex-col"
                              >
                                {/* Image */}
                                <div className="relative h-52 m-3 mb-0 overflow-hidden rounded-xl">
                                  <img 
                                    src={service.image} 
                                    alt={service.title}
                                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${index === 0 || index === 1 ? 'object-[center_20%]' : ''}`}
                                  />
                                </div>

                                {/* Content */}
                                <div className="p-5 pt-4 flex flex-col flex-grow">
                                  {/* Tier Badge */}
                                  <div className="mb-3">
                                    <span className={`inline-block px-3 py-1 text-xs font-bold tracking-widest text-white bg-gradient-to-r ${service.tierColor} rounded-full shadow-lg`}>
                                      {service.tier}
                                    </span>
                                    <p className="text-gray-500 text-xs mt-1.5 italic">{service.tagline}</p>
                                  </div>
                                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{service.title}</h3>
                                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">{service.description}</p>

                                  {/* Commitments/Guarantees */}
                                  {service.commitments && (
                                    <div className="mb-4 p-3 rounded-xl bg-gradient-to-r from-amber-500/10 to-amber-600/5 border border-amber-500/20">
                                      <ul className="space-y-2">
                                        {service.commitments.map((commitment, idx) => (
                                          <li key={idx} className="flex items-center text-amber-300 text-sm font-medium">
                                            <Zap className="w-4 h-4 mr-2 flex-shrink-0 text-amber-400" />
                                            {commitment}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}

                                  {/* Features */}
                                  <ul className="space-y-2 mb-4">
                                    {service.features.map((feature, idx) => (
                                      <li key={idx} className="flex items-center text-gray-300 text-sm">
                                        <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center mr-2 flex-shrink-0">
                                          <Check className="w-3 h-3 text-blue-400" />
                                        </div>
                                        {feature}
                                      </li>
                                    ))}
                                  </ul>

                                  {/* Arrow Button - pushed to bottom */}
                                  <div className="flex justify-end mt-auto">
                                    <div className="w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-600 group-hover:scale-110 flex items-center justify-center transition-all shadow-lg shadow-blue-500/30">
                                      <ChevronRight className="w-5 h-5 text-white" />
                                    </div>
                                  </div>
                                  </div>
                                  </Link>
                                  );
                                  })}
                          </div>
                        </div>

          {/* Post-placement support note */}
          <div className="mt-12 text-center">
            <p className="text-gray-300 text-sm font-medium">
              {language === 'en' 
                ? '✓ All programs include 90-day post-placement support'
                : '✓ Todos los programas incluyen 90 días de apoyo post-colocación'}
            </p>
          </div>
          </div>
          </section>

          {/* Four Career Pathways Section */}
          <section className="pt-12 pb-24 bg-gradient-to-b from-[#1A2F4A] via-[#1E3A5F] to-[#0F1B2E] overflow-hidden">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  {language === 'en' ? 'Four Career Pathways' : 'Cuatro Caminos Profesionales'}
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  {language === 'en' 
                    ? 'We support every professional transition - wherever your next chapter leads'
                    : 'Apoyamos cada transición profesional - donde sea que te lleve tu próximo capítulo'}
                </p>
              </div>

              {/* Timeline Pathway Design */}
              <div className="relative">
                {/* Connecting line - desktop */}
                <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-blue-500/50 via-amber-500/50 via-teal-500/50 to-purple-500/50" />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
                  {[
                    {
                      icon: Briefcase,
                      titleEN: 'Job Placement & Advancement',
                      titleES: 'Colocación y Avance Laboral',
                      descEN: 'Find your next role with confidence. 93% success in under 90 days.',
                      descES: 'Encuentra tu próximo rol con confianza. 93% de éxito en menos de 90 días.',
                      color: 'text-blue-400',
                      bgColor: 'bg-blue-500',
                      glowColor: 'shadow-blue-500/50',
                      ringColor: 'ring-blue-500/30'
                    },
                    {
                      icon: Lightbulb,
                      titleEN: 'Entrepreneurship & Consulting',
                      titleES: 'Emprendimiento y Consultoría',
                      descEN: 'Launch your venture or consulting practice with expert guidance.',
                      descES: 'Lanza tu emprendimiento o consultoría con orientación experta.',
                      color: 'text-amber-400',
                      bgColor: 'bg-amber-500',
                      glowColor: 'shadow-amber-500/50',
                      ringColor: 'ring-amber-500/30'
                    },
                    {
                      icon: Umbrella,
                      titleEN: 'Retirement Planning',
                      titleES: 'Planificación de Retiro',
                      descEN: 'Design your next life chapter with financial planning.',
                      descES: 'Diseña tu próximo capítulo con planificación financiera.',
                      color: 'text-teal-400',
                      bgColor: 'bg-teal-500',
                      glowColor: 'shadow-teal-500/50',
                      ringColor: 'ring-teal-500/30'
                    },
                    {
                      icon: Target,
                      titleEN: 'Board & Advisory',
                      titleES: 'Consejos Directivos y Roles Asesores',
                      descEN: 'Position yourself on boards and advisory committees.',
                      descES: 'Posiciónate en juntas directivas y comités asesores.',
                      color: 'text-purple-400',
                      bgColor: 'bg-purple-500',
                      glowColor: 'shadow-purple-500/50',
                      ringColor: 'ring-purple-500/30'
                    }
                  ].map((pathway, index) => {
                    const Icon = pathway.icon;
                    return (
                      <div 
                        key={index}
                        className="group flex flex-col items-center text-center cursor-pointer"
                      >
                        {/* Node circle */}
                        <div className={`relative w-28 h-28 md:w-32 md:h-32 rounded-full ${pathway.bgColor}/10 ring-2 ${pathway.ringColor} flex items-center justify-center mb-6 group-hover:ring-4 group-hover:${pathway.ringColor} group-hover:shadow-xl ${pathway.glowColor} transition-all duration-500`}>
                          {/* Inner glow */}
                          <div className={`absolute inset-2 rounded-full ${pathway.bgColor}/20 group-hover:${pathway.bgColor}/30 transition-all duration-500`} />

                          {/* Icon container */}
                          <div className={`relative z-10 w-16 h-16 md:w-20 md:h-20 rounded-full ${pathway.bgColor}/20 flex items-center justify-center group-hover:scale-110 group-hover:${pathway.bgColor}/40 transition-all duration-300`}>
                            <Icon className={`w-8 h-8 md:w-10 md:h-10 ${pathway.color} group-hover:scale-110 transition-transform duration-300`} />
                          </div>

                          {/* Pulse effect on hover */}
                          <div className={`absolute inset-0 rounded-full ${pathway.bgColor} opacity-0 group-hover:opacity-20 group-hover:animate-ping transition-opacity`} style={{ animationDuration: '1.5s' }} />
                        </div>

                        {/* Title */}
                        <h3 className={`text-lg font-bold text-white mb-2 group-hover:${pathway.color} transition-colors duration-300`}>
                          {language === 'en' ? pathway.titleEN : pathway.titleES}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-gray-400 leading-relaxed max-w-[220px] group-hover:text-gray-300 transition-colors duration-300">
                          {language === 'en' ? pathway.descEN : pathway.descES}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Compare Our Programs Section */}
          <section id="comparison" className="py-24 bg-gradient-to-b from-slate-50 to-white">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  {language === 'en' ? 'Compare Our Programs' : 'Compara Nuestros Programas'}
                </h2>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                  {language === 'en' 
                    ? "Find the right solution for your organization's needs"
                    : 'Encuentra la solución adecuada para las necesidades de tu organización'}
                </p>
              </div>

              {/* Comparison Table */}
              <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                {[
                  {
                    titleEN: 'Executive Outplacement',
                    titleES: 'Outplacement Ejecutivo',
                    popular: false,
                    color: 'border-blue-500',
                    buttonColor: 'bg-blue-500 hover:bg-blue-600',
                    features: {
                      bestForEN: 'C-Suite & Senior Leaders',
                      bestForES: 'C-Suite y Líderes Senior',
                      coachingEN: 'Unlimited 1-on-1',
                      coachingES: 'Ilimitado 1 a 1',
                      durationEN: '12-24 months',
                      durationES: '12-24 meses',
                      resourcesEN: 'Premium Suite',
                      resourcesES: 'Suite Premium',
                      jobSearchEN: 'Executive Network',
                      jobSearchES: 'Red Ejecutiva',
                      technologyEN: 'Full Access + Concierge',
                      technologyES: 'Acceso Total + Concierge'
                    }
                  },
                  {
                    titleEN: 'Professional & Manager Outplacement',
                    titleES: 'Outplacement Profesional y Gerencial',
                    popular: true,
                    color: 'border-teal-500',
                    buttonColor: 'bg-teal-500 hover:bg-teal-600',
                    features: {
                      bestForEN: 'Mid-Level Professionals',
                      bestForES: 'Profesionales de Nivel Medio',
                      coachingEN: 'Dedicated Coach',
                      coachingES: 'Coach Dedicado',
                      durationEN: '6-12 months',
                      durationES: '6-12 meses',
                      resourcesEN: 'Full Access',
                      resourcesES: 'Acceso Completo',
                      jobSearchEN: 'Personalized Strategy',
                      jobSearchES: 'Estrategia Personalizada',
                      technologyEN: 'Full Access',
                      technologyES: 'Acceso Completo'
                    }
                  },
                  {
                    titleEN: 'Group Outplacement Programs',
                    titleES: 'Programas de Outplacement Grupal',
                    popular: false,
                    color: 'border-amber-500',
                    buttonColor: 'bg-amber-500 hover:bg-amber-600',
                    features: {
                      bestForEN: 'Workforce Transitions',
                      bestForES: 'Transiciones de Fuerza Laboral',
                      coachingEN: 'Group Sessions + Individual',
                      coachingES: 'Sesiones Grupales + Individual',
                      durationEN: '1-2 days to 6 months',
                      durationES: '1-2 días a 6 meses',
                      resourcesEN: 'Essential Tools',
                      resourcesES: 'Herramientas Esenciales',
                      jobSearchEN: 'Structured Program',
                      jobSearchES: 'Programa Estructurado',
                      technologyEN: 'Core Platform',
                      technologyES: 'Plataforma Principal'
                    }
                  }
                ].map((program, index) => (
                  <div 
                    key={index}
                    className={`group relative bg-white rounded-2xl border-2 ${program.popular ? program.color : 'border-gray-200'} p-6 lg:p-8 hover:shadow-xl hover:border-teal-400 transition-all duration-300 ${program.popular ? 'ring-2 ring-teal-500/20 shadow-lg' : ''}`}
                  >
                    {/* Popular Badge */}
                    {program.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <span className="bg-teal-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-md">
                          {language === 'en' ? 'Most Popular' : 'Más Popular'}
                        </span>
                      </div>
                    )}

                    {/* Program Title */}
                    <h3 className="text-xl font-bold text-gray-900 text-center mb-6 pt-2">
                      {language === 'en' ? program.titleEN : program.titleES}
                    </h3>

                    {/* Features List */}
                    <div className="space-y-4">
                      {[
                        { labelEN: 'Best For', labelES: 'Ideal Para', valueEN: program.features.bestForEN, valueES: program.features.bestForES },
                        { labelEN: 'Coaching Model', labelES: 'Modelo de Coaching', valueEN: program.features.coachingEN, valueES: program.features.coachingES },
                        { labelEN: 'Duration', labelES: 'Duración', valueEN: program.features.durationEN, valueES: program.features.durationES },
                        { labelEN: 'Career Resources', labelES: 'Recursos de Carrera', valueEN: program.features.resourcesEN, valueES: program.features.resourcesES },
                        { labelEN: 'Job Search Support', labelES: 'Apoyo en Búsqueda', valueEN: program.features.jobSearchEN, valueES: program.features.jobSearchES },
                        { labelEN: 'Technology Platform', labelES: 'Plataforma Tecnológica', valueEN: program.features.technologyEN, valueES: program.features.technologyES }
                      ].map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-teal-600" />
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide">
                              {language === 'en' ? feature.labelEN : feature.labelES}
                            </div>
                            <div className="text-sm font-medium text-gray-900">
                              {language === 'en' ? feature.valueEN : feature.valueES}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Button 
                      className={`w-full mt-8 ${program.buttonColor} text-white font-semibold py-5`}
                      onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
                    >
                      {language === 'en' ? 'Get Started' : 'Comenzar'}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Shore Career Hub Section */}
          <section className="py-24 bg-gradient-to-b from-[#0A1628] via-[#0F1B2E] to-[#1A2F4A] overflow-hidden">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  {language === 'en' ? 'The Shore Career Hub Ecosystem' : 'El Ecosistema Shore Career Hub'}
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  {language === 'en' 
                    ? 'Where technology meets human expertise to power your career transformation'
                    : 'Donde la tecnología se encuentra con la experiencia humana para impulsar tu transformación profesional'}
                </p>
              </div>

              {/* Platform Components Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: FileText,
                    titleEN: 'AI Resume Builder',
                    titleES: 'Constructor de CV con IA',
                    descEN: 'Create ATS-optimized resumes with AI-powered suggestions and executive storytelling frameworks',
                    descES: 'Crea currículums optimizados para ATS con sugerencias de IA y marcos de narrativa ejecutiva',
                    color: 'from-blue-500 to-cyan-500',
                    glowColor: 'shadow-blue-500/30'
                  },
                  {
                    icon: GraduationCap,
                    titleEN: 'Skills Development (LMS)',
                    titleES: 'Desarrollo de Habilidades (LMS)',
                    descEN: 'Access curated courses from IBM SkillsBuild, Google, Coursera, and executive programs from top business schools',
                    descES: 'Accede a cursos selectos de IBM SkillsBuild, Google, Coursera y programas ejecutivos de las mejores escuelas de negocios',
                    color: 'from-violet-500 to-purple-500',
                    glowColor: 'shadow-violet-500/30'
                  },
                  {
                    icon: Crosshair,
                    titleEN: 'Job Matching Engine',
                    titleES: 'Motor de Matching de Empleos',
                    descEN: 'Connect with real opportunities through our national and international job database, updated daily',
                    descES: 'Conéctate con oportunidades reales a través de nuestra base de datos nacional e internacional, actualizada diariamente',
                    color: 'from-teal-500 to-emerald-500',
                    glowColor: 'shadow-teal-500/30'
                  },
                  {
                    icon: MessageCircle,
                    titleEN: 'Career Concierge',
                    titleES: 'Concierge de Carrera',
                    descEN: 'On-demand access to certified coaches whenever you need guidance - available via WhatsApp, email, or video',
                    descES: 'Acceso bajo demanda a coaches certificados cuando necesites orientación - disponible por WhatsApp, email o video',
                    color: 'from-amber-500 to-orange-500',
                    glowColor: 'shadow-amber-500/30'
                  }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={index}
                      className={`group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 hover:shadow-2xl ${item.glowColor} transition-all duration-500 cursor-pointer`}
                    >
                      {/* Icon with glow */}
                      <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg ${item.glowColor}`}>
                        <Icon className="w-7 h-7 text-white" />
                        {/* Glow effect */}
                        <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-500`} />
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-teal-400 transition-colors duration-300">
                        {language === 'en' ? item.titleEN : item.titleES}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                        {language === 'en' ? item.descEN : item.descES}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* CTA Button */}
              <div className="text-center mt-12">
                <Button 
                  size="lg"
                  className="bg-teal-500 hover:bg-teal-600 text-white font-semibold px-10 py-6 text-lg shadow-xl shadow-teal-500/30 transition-all duration-300 rounded-full"
                  onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
                >
                  {language === 'en' ? 'Explore the Platform' : 'Explorar la Plataforma'}
                </Button>
              </div>
            </div>
          </section>

      {/* Quote Banner with Image */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                    <div 
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{ 
                                      backgroundImage: `url('https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?q=80&w=2940&auto=format&fit=crop')`,
                                    }}
                                  />
                                  <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
            {t.transitionQuote}
          </h2>
        </div>
      </section>



              {/* Contact Form Section */}
      <section id="contact-form" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {t.formTitle}
              </h2>
              <p className="text-gray-600 mb-8">
                {t.formSubtitle}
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
                  <input type="hidden" name="_subject" value="Outplacement Form Submission" />
                  <input type="hidden" name="_cc" value="info@shore.com.mx" />
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Full Name' : 'Nombre Completo'}</label>
                      <Input 
                        name="full_name"
                        className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">Email</label>
                      <Input 
                        name="email"
                        type="email"
                        className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Company' : 'Empresa'}</label>
                      <Input 
                        name="company"
                        className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Phone' : 'Teléfono'}</label>
                      <Input 
                        name="phone"
                        type="tel"
                        className="bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Number of Employees Affected' : 'Número de Empleados Afectados'}</label>
                    <Input 
                      name="employees_affected"
                      placeholder={language === 'en' ? 'e.g., 10-50' : 'ej., 10-50'}
                      className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-gray-700 text-sm font-medium mb-1 block">{language === 'en' ? 'Tell us about your situation' : 'Cuéntanos sobre tu situación'}</label>
                    <Textarea 
                      name="situation"
                      className="bg-white border-gray-300 text-gray-900 min-h-[120px] focus:border-blue-500"
                    />
                  </div>

                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-6 text-lg"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        {language === 'en' ? 'Sending...' : 'Enviando...'}
                      </div>
                    ) : (
                      <>
                        <Mail className="w-5 h-5 mr-2" />
                        {t.submitButton}
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Right Side - Image and Contact Info */}
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden bg-gray-100">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/000954664_image.png"
                  alt="Team collaboration"
                  className="w-full h-[300px] object-contain"
                />
              </div>

              <div className="bg-[#0F1B2E] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">{t.preferToTalk}</h3>
                <div className="space-y-4">
                  <a href="tel:+525563267800" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-blue-400" />
                    </div>
                    <span>+52 (55) 6326 7800</span>
                  </a>
                  <a href="mailto:info@shore.com.mx" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-blue-400" />
                    </div>
                    <span>info@shore.com.mx</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          </div>
          </section>

          {/* FAQ Section */}
          <section className="py-20 bg-[#f8fafc]">
          <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            {language === 'en' ? 'Frequently Asked Questions' : 'Preguntas Frecuentes'}
          </h2>

          <div className="space-y-4">
            {[
              {
                qEN: "What is outplacement?",
                qES: "¿Qué es el outplacement?",
                aEN: "Outplacement, also known as career transition or employee redeployment, is a professional service that companies offer to employees who are leaving the organization. Unlike a traditional severance package, outplacement includes personalized coaching, resume preparation, job search strategies, and access to employer networks to help the employee find a new opportunity faster while protecting the company's reputation.",
                aES: "El outplacement, también conocido como transición de carrera o recolocación de personal, es un servicio profesional que las empresas ofrecen a empleados que están saliendo de la organización. A diferencia de una liquidación tradicional, el outplacement incluye coaching personalizado, preparación de CV, estrategias de búsqueda de empleo y acceso a red de empleadores para ayudar al empleado a encontrar una nueva oportunidad más rápido mientras protege la reputación de la empresa."
              },
              {
                qEN: "What is the difference between outplacement and severance?",
                qES: "¿Cuál es la diferencia entre outplacement y liquidación?",
                aEN: "Severance offers only financial compensation. Outplacement goes further: it includes career coaching, optimized resume preparation, networking strategies, access to job boards, and emotional support. The goal is for the employee to find a better job in less time, protecting the employer brand.",
                aES: "La liquidación ofrece solo compensación económica. El outplacement va más allá: incluye coaching de carrera, preparación de CV optimizado, estrategias de networking, acceso a bolsa de trabajo y apoyo emocional. El objetivo es que el empleado encuentre un mejor empleo en menos tiempo, protegiendo la marca empleadora."
              },
              {
                qEN: "Who needs outplacement services?",
                qES: "¿Quién necesita servicios de outplacement?",
                aEN: "Companies undergoing restructuring, position elimination, or strategic changes who want to maintain their reputation as a responsible employer. Outplacement benefits both C-suite executives and mid-level professionals as well as groups of employees, protecting the morale of the remaining team.",
                aES: "Empresas que realizan reestructuraciones, eliminación de puestos o cambios estratégicos y desean mantener su reputación como empleador responsable. El outplacement beneficia tanto a ejecutivos C-suite como a profesionales de nivel medio y grupos de empleados, protegiendo la moral del equipo restante."
              },
              {
                qEN: "How long does the outplacement program last?",
                qES: "¿Cuánto dura el programa de outplacement?",
                aEN: "Program duration varies by level: Executive (12-24 months), Individual (6-12 months), and Group (3-6 months). All include 90-day post-placement support.",
                aES: "La duración del programa varía por nivel: Ejecutivo (12-24 meses), Individual (6-12 meses) y Grupal (3-6 meses). Todos incluyen 90 días de apoyo post-colocación."
              },
              {
                qEN: "What is included in the Shore Career Hub platform?",
                qES: "¿Qué incluye la plataforma Shore Career Hub?",
                aEN: "Full access to AI resume builder, LMS courses, job matching engine, and Career Concierge on-demand coaching.",
                aES: "Acceso completo al constructor de CV con IA, cursos LMS, motor de matching de empleos y coaching bajo demanda de Career Concierge."
              },
              {
                qEN: "Do you offer bilingual services?",
                qES: "¿Ofrecen servicios bilingües?",
                aEN: "Yes, all our programs are available in English and Spanish with culturally-adapted content for Mexico and Latin America.",
                aES: "Sí, todos nuestros programas están disponibles en inglés y español con contenido culturalmente adaptado para México y Latinoamérica."
              },
              {
                qEN: "How do you measure success?",
                qES: "¿Cómo miden el éxito?",
                aEN: "We track placement rates, time-to-placement, participant satisfaction, and 90-day retention in new roles.",
                aES: "Medimos tasas de colocación, tiempo de colocación, satisfacción de participantes y retención de 90 días en nuevos roles."
              },
              {
                qEN: "How to choose the best outplacement company in Mexico?",
                qES: "¿Cómo elegir la mejor empresa de outplacement en México?",
                aEN: "When choosing an outplacement provider, consider their industry experience, coaching methodology, technology platform, employer network, and proven placement rates. Shore offers over 25 years as an outplacement company in Mexico with 90%+ placement success.",
                aES: "Al elegir un proveedor de outplacement, considera su experiencia en tu industria, metodología de coaching, plataforma tecnológica, red de empleadores y tasas de colocación comprobadas. Shore ofrece más de 25 años como empresa de outplacement en México con 90%+ de éxito en colocación."
              }
            ].map((faq, index) => (
              <FaqItem 
                key={index}
                question={language === 'en' ? faq.qEN : faq.qES}
                answer={language === 'en' ? faq.aEN : faq.aES}
              />
            ))}
          </div>
          </div>
          </section>
          </div>
          );
          }