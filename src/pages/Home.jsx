import React from 'react';
import HeroSection from '../components/home/HeroSection';
import DifferentiatorsSection from '../components/home/DifferentiatorsSection';
import ContactSection from '../components/home/ContactSection';
import StickyCTABar from '../components/conversion/StickyCTABar';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../components/LanguageContext';

export default function Home() {
  const { language } = useLanguage();
  
  const metaDescription = language === 'es'
    ? 'Shore México: Executive search, outplacement y desarrollo de liderazgo. Soluciones integrales de talento para empresas líderes. 65+ años.'
    : 'Shore Mexico: Executive search, outplacement & leadership development. Comprehensive talent solutions for leading companies. 65+ years.';

  return (
    <div className="bg-[#0A1628]">
      <Helmet>
        <title>{language === 'es' ? 'Shore - Inicio' : 'Shore - Home'}</title>
        <meta name="description" content={metaDescription} />
        <meta name="google-site-verification" content="Cvx6dv6OunbveaMqy2k_7Fo3mosno4GfkP3UyRmzQf8" />
        <meta name="google-site-verification" content="Cvx6dv6OunbveaMqy2k_7Fo3mosno4GfkP3UyRmzQf8" />
        <meta property="og:title" content={language === 'es' ? 'Shore - Inicio' : 'Shore - Home'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Inicio' : 'Shore - Home'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>
      
      <StickyCTABar scrollThreshold={600} variant="home" />
      <HeroSection />

      <DifferentiatorsSection />

      <div id="contact">
        <ContactSection />
      </div>
    </div>
  );
}