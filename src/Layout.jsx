import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Menu, X, ChevronUp, ChevronDown, Linkedin, Twitter, Facebook, Instagram, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import GoogleTagManager from './components/GoogleTagManager';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import { ENABLE_SOLUTIONS_MEGAMENU } from './components/constants';
import SolutionsMegaMenu from './components/nav/SolutionsMegaMenu';
import { SOLUTIONS_MENU } from './components/config/solutionsMenu';
import WhatsAppFloatButton from './components/conversion/WhatsAppFloatButton';


function LayoutContent({ children }) {
  const { language, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showSolutionsDropdown, setShowSolutionsDropdown] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const location = useLocation();
  const navigate = useNavigate();
  
  const openTimeoutRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const dropdownRef = useRef(null);
  const hoverCloseTimer = useRef(null); // Added for mega menu delayed close

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setShowSolutionsDropdown(false);
    setIsSolutionsOpen(false);
    setIsMobileMenuOpen(false);
    setFocusedIndex(-1);
  }, [location]);

  useEffect(() => {
    return () => {
      if (openTimeoutRef.current) clearTimeout(openTimeoutRef.current);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
      if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current); // Clear hover close timer on unmount
    };
  }, []);

  useEffect(() => {
    if (ENABLE_SOLUTIONS_MEGAMENU || !showSolutionsDropdown) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowSolutionsDropdown(false);
        setFocusedIndex(-1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setFocusedIndex((prev) => (prev < solutionItems.length - 1 ? prev + 1 : prev));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusedIndex((prev) => (prev > 0 ? prev - 1 : 0));
      } else if (e.key === 'Enter' && focusedIndex >= 0) {
        e.preventDefault();
        const item = solutionItems[focusedIndex];
        window.location.href = createPageUrl(item.page);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showSolutionsDropdown, focusedIndex, ENABLE_SOLUTIONS_MEGAMENU]);

  // Functions for mega menu delayed close
  const clearCloseTimer = () => {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    hoverCloseTimer.current = setTimeout(() => {
      setIsSolutionsOpen(false);
    }, 100);
  };

  const getPillarRoute = (pillarId) => {
    const pillarRoutes = {
      'executive-search': 'ExecutiveSearch',
      'acquisition-search': 'AcquisitionSearch',
      'assessment': 'Assessment',
      'development': 'LeadershipDevelopment',
      'outplacement': 'Outplacement',
      'workforce': 'WorkforceSolutions',
      'transformation': 'OrganizationalTransformation'
    };
    return pillarRoutes[pillarId] || 'Home';
  };

  const solutionItems = SOLUTIONS_MENU.pillars.map(pillar => ({
    labelEN: pillar.label.en,
    labelES: pillar.label.es,
    page: getPillarRoute(pillar.id),
    subItems: pillar.items?.map(item => ({
      labelEN: item.name.en,
      labelES: item.name.es,
      anchor: item.anchor
    }))
  }));

  const navigationItems = [
    { label: t.solutions, hasDropdown: true },
    { label: t.industries, page: 'Industries' },
    { label: t.about, page: 'About' },
  ];

  const handleDropdownMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (openTimeoutRef.current) {
      clearTimeout(openTimeoutRef.current);
    }
    setShowSolutionsDropdown(true);
  };

  const handleDropdownMouseLeave = () => {
    if (openTimeoutRef.current) {
      clearTimeout(openTimeoutRef.current);
      openTimeoutRef.current = null;
    }
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setShowSolutionsDropdown(false);
      setFocusedIndex(-1);
    }, 100);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href) => {
    setIsMobileMenuOpen(false);
    setShowSolutionsDropdown(false);
    setIsSolutionsOpen(false);
    clearCloseTimer();
    if (href && href.startsWith('#')) {
      const isHome = location.pathname === '/' || location.pathname === createPageUrl('Home');
      if (isHome) {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate(createPageUrl('Home'));
        setTimeout(() => {
          const element = document.querySelector(href);
          element?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert(language === 'en' ? 'Thank you for subscribing!' : '¡Gracias por suscribirte!');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-[#0A1628]">
      <Helmet>
        <script id="ze-snippet" src="https://static.zdassets.com/ekr/snippet.js?key=83884db8-6a5a-49ec-b96d-db35bd5244d1" />
      </Helmet>
      <GoogleTagManager gtmId="GTM-N2BD58KB" />
      <WhatsAppFloatButton />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#0e1726] border-b border-white/10 ${
          isScrolled
            ? 'shadow-xl shadow-black/20'
            : ''
        }`}
      >
        <div className="relative">
          <nav className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link 
                to={createPageUrl('Home')} 
                className="flex items-center mr-2 sm:mr-4" 
                onClick={() => {
                  setShowSolutionsDropdown(false);
                  setIsSolutionsOpen(false);
                  clearCloseTimer();
                }}
              >
                <img 
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/b0a75ca0d_Asset11x.png" 
                      alt="Shore" 
                      style={{ height: '60px', width: 'auto', objectFit: 'contain' }}
                      className="hidden md:block"
                    />
                    <img 
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/b0a75ca0d_Asset11x.png" 
                      alt="Shore" 
                      style={{ height: '48px', width: 'auto', objectFit: 'contain' }}
                      className="hidden sm:block md:hidden"
                    />
                    <img 
                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/b0a75ca0d_Asset11x.png" 
                      alt="Shore" 
                      style={{ height: '40px', width: 'auto', objectFit: 'contain' }}
                      className="block sm:hidden"
                    />
              </Link>

              <div className="hidden lg:flex items-center gap-8">
                {navigationItems.map((item, index) => (
                  <div key={index} className="relative">
                    {item.hasDropdown ? (
                      ENABLE_SOLUTIONS_MEGAMENU ? (
                        <div onMouseLeave={scheduleClose}> {/* Added wrapper div for delayed close */}
                          <button
                            onMouseEnter={() => { // Modified onMouseEnter to clear timer
                              clearCloseTimer();
                              setIsSolutionsOpen(true);
                            }}
                            onFocus={() => setIsSolutionsOpen(true)}
                            onBlur={(e) => {
                              // If focus leaves the button and not entering a child element
                              // this will still close immediately.
                              // For full delayed-close for keyboard, SolutionsMegaMenu needs to handle focus within.
                              if (!e.currentTarget.contains(e.relatedTarget)) {
                                setIsSolutionsOpen(false);
                              }
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'ArrowDown') {
                                e.preventDefault();
                                setIsSolutionsOpen(true);
                                setTimeout(() => {
                                  const firstPillar = document.querySelector('#solutions-mega [role="menuitem"]');
                                  if (firstPillar) firstPillar.focus();
                                }, 50);
                              }
                            }}
                            aria-expanded={isSolutionsOpen}
                            aria-haspopup="true"
                            className="flex items-center gap-1 text-white/90 hover:text-blue-400 font-medium transition-colors py-2"
                          >
                            {item.label}
                            {isSolutionsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        </div>
                      ) : (
                        <div
                          className="relative"
                          onMouseEnter={handleDropdownMouseEnter}
                          onMouseLeave={handleDropdownMouseLeave}
                          ref={dropdownRef}
                        >
                          <button className="flex items-center gap-1 text-white/90 hover:text-blue-400 font-medium transition-colors py-2">
                            {item.label}
                            <ChevronDown className="w-4 h-4" />
                          </button>
                          
                          {showSolutionsDropdown && (
                            <div 
                              className="absolute top-full left-0 w-80 bg-[#1A2F4A] border-2 border-blue-500/20 rounded-xl shadow-2xl backdrop-blur-md overflow-hidden"
                              style={{ zIndex: 1000, maxHeight: '80vh', overflowY: 'auto' }}
                            >
                              <div className="py-2">
                                {solutionItems.map((solution, idx) => (
                                  <Link
                                    key={idx}
                                    to={createPageUrl(solution.page)}
                                    className={`block px-6 py-3 text-gray-300 hover:text-blue-400 hover:bg-white/5 transition-colors ${
                                      focusedIndex === idx ? 'bg-white/5 text-blue-400' : ''
                                    }`}
                                    onClick={() => {
                                      setShowSolutionsDropdown(false);
                                      setFocusedIndex(-1);
                                    }}
                                    onMouseEnter={() => setFocusedIndex(idx)}
                                  >
                                    {language === 'en' ? solution.labelEN : solution.labelES}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )
                    ) : item.href ? (
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.href);
                        }}
                        className="text-white/90 hover:text-blue-400 font-medium transition-colors relative group"
                      >
                        {item.label}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
                      </a>
                    ) : (
                      <Link
                        to={createPageUrl(item.page)}
                        className="text-white/90 hover:text-blue-400 font-medium transition-colors relative group"
                        onClick={() => {
                          setShowSolutionsDropdown(false);
                          setIsSolutionsOpen(false);
                          clearCloseTimer(); // Clear mega menu close timer if link clicked
                        }}
                      >
                        {item.label}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 sm:gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleLanguage}
                  className="text-gray-300 hover:text-blue-400 hover:bg-amber-500/10 gap-1 sm:gap-2 px-2 sm:px-4"
                >
                  <Globe className="w-4 h-4" />
                  <span className="font-semibold text-xs sm:text-sm">{language.toUpperCase()}</span>
                </Button>

                <Button
                  className="hidden md:flex bg-blue-500 hover:bg-blue-600 text-white font-semibold"
                  onClick={() => handleNavClick('#contact')}
                >
                  {t.contact}
                </Button>

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(!isMobileMenuOpen);
                    setIsSolutionsOpen(false);
                    clearCloseTimer();
                  }}
                  className="lg:hidden text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>

            {isMobileMenuOpen && (
              <div className="lg:hidden mt-4 py-4 border-t border-white/10 max-h-[calc(100vh-80px)] overflow-y-auto">
                <div className="flex flex-col gap-3 pb-4">
                  <div>
                    <div className="text-white/90 font-semibold py-2 px-3 text-base mb-1">{t.solutions}</div>
                    <div className="grid grid-cols-1 gap-2 px-3">
                      {SOLUTIONS_MENU.pillars.map((pillar, idx) => {
                        const iconComponents = {
                          Search: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
                          ClipboardCheck: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>,
                          TrendingUp: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
                          Users: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
                          Briefcase: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
                          Building2: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                        };
                        const Icon = iconComponents[pillar.icon] || iconComponents.Search;
                        return (
                          <Link
                            key={pillar.id}
                            to={createPageUrl(getPillarRoute(pillar.id))}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-2.5 px-3 rounded-xl border border-white/10 hover:border-blue-500/30 hover:bg-white/[0.04] transition-all"
                          >
                            <div className="flex items-center gap-2.5 mb-1">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/15 to-blue-600/10 border border-blue-400/20 flex items-center justify-center flex-shrink-0">
                                <div className="text-blue-400">
                                  {Icon}
                                </div>
                              </div>
                              <h3 className="text-white font-semibold text-sm uppercase">
                                {pillar.label[language]}
                              </h3>
                            </div>
                            {pillar.tagline && (
                              <p className="text-white/60 text-xs leading-snug font-light">
                                {pillar.tagline[language]}
                              </p>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {navigationItems.slice(1).map((item, index) => (
                    item.href ? (
                      <a
                        key={index}
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.href);
                        }}
                        className="text-white/90 hover:text-blue-400 font-semibold py-3 px-3 rounded-lg hover:bg-white/5 min-h-[44px] flex items-center text-base"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        key={index}
                        to={createPageUrl(item.page)}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-white/90 hover:text-blue-400 font-semibold py-3 px-3 rounded-lg hover:bg-white/5 min-h-[44px] flex items-center text-base"
                      >
                        {item.label}
                      </Link>
                    )
                  ))}
                  
                  <Button
                    size="lg"
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold mt-3 min-h-[48px] text-base"
                    onClick={() => handleNavClick('#contact')}
                  >
                    {t.contact}
                  </Button>
                </div>
              </div>
            )}
          </nav>
          
          {ENABLE_SOLUTIONS_MEGAMENU && (
            <SolutionsMegaMenu 
              isOpen={isSolutionsOpen} 
              onClose={() => {
                setIsSolutionsOpen(false);
                clearCloseTimer(); // Ensure timer is cleared on manual close (e.g. from inside menu)
              }}
              clearCloseTimer={clearCloseTimer}
              scheduleClose={scheduleClose}
            />
          )}
        </div>
      </header>

      <main className="pt-0">{children}</main>

      <footer className="bg-[#0A1628] border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 pb-8 border-b border-white/10">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-white font-semibold text-lg mb-2">
                {language === 'en' ? 'Leadership insights for decision-makers, monthly.' : 'Insights de liderazgo para tomadores de decisión, mensuales.'}
              </h3>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-3 mt-4">
                <Input
                  type="email"
                  placeholder={language === 'en' ? 'Your email' : 'Tu correo'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-500"
                />
                <Button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-semibold">
                  {language === 'en' ? 'Subscribe' : 'Suscribirse'}
                </Button>
              </form>
              <p className="text-gray-500 text-xs mt-2">
                {language === 'en' ? 'View our ' : 'Ver nuestra '}
                <Link to={createPageUrl('Privacy')} className="underline hover:text-blue-400">
                  {language === 'en' ? 'privacy policy' : 'política de privacidad'}
                </Link>
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
                                <div className="mb-4">
                                                    <img 
                                                      src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/b0a75ca0d_Asset11x.png" 
                                                      alt="Shore" 
                                                      className="h-12 w-auto"
                                                    />
                                                  </div>
                                <p className="text-white text-sm">{t.footerTagline}</p>
                              </div>

            <div>
              <h3 className="text-white font-semibold mb-4">{t.solutions}</h3>
              <ul className="space-y-2 text-white text-sm">
                <li>
                  <Link to={createPageUrl('ExecutiveSearch')} className="hover:text-blue-400 transition-colors">
                    {t.executiveSearch}
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl('Outplacement')} className="hover:text-blue-400 transition-colors">
                    {t.outplacement}
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl('AcquisitionSearch')} className="hover:text-blue-400 transition-colors">
                    {t.talentAcquisition}
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl('Assessment')} className="hover:text-blue-400 transition-colors">
                    {t.assessments}
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl('LeadershipDevelopment')} className="hover:text-blue-400 transition-colors">
                    {t.talentDev}
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl('WorkforceSolutions')} className="hover:text-blue-400 transition-colors">
                    {t.nearshoring}
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl('OrganizationalTransformation')} className="hover:text-blue-400 transition-colors">
                    {t.orgTransformation}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">
                {language === 'en' ? 'Company' : 'Empresa'}
              </h3>
              <ul className="space-y-2 text-white text-sm">
                <li>
                  <Link to={createPageUrl('About')} className="hover:text-blue-400 transition-colors">
                    {language === 'en' ? 'About Us' : 'Quiénes Somos'}
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => handleNavClick('#contact')}
                    className="hover:text-blue-400 transition-colors text-left"
                  >
                    {t.contact}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">{t.followUs}</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/company/shore-consulting-group"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-blue-500/20 flex items-center justify-center text-gray-400 hover:text-blue-400 transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=100041323733187"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-blue-500/20 flex items-center justify-center text-gray-400 hover:text-blue-400 transition-all"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/shoremexico/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-blue-500/20 flex items-center justify-center text-gray-400 hover:text-blue-400 transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                </div>
                </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
            © 2025 Shore. {language === 'en' ? 'All rights reserved.' : 'Todos los derechos reservados.'}
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 text-white shadow-xl shadow-blue-500/30 flex items-center justify-center transition-all hover:scale-110 z-50"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}

      <style jsx>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}

export default function Layout({ children }) {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <LayoutContent>{children}</LayoutContent>
      </LanguageProvider>
    </HelmetProvider>
  );
}