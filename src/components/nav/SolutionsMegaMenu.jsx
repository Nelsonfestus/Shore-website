import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { SOLUTIONS_MENU } from '../config/solutionsMenu';
import { useLanguage } from '../LanguageContext';
import { Search, ClipboardCheck, TrendingUp, Users, Briefcase, Building2, ChevronRight } from 'lucide-react';

const iconMap = {
  Search,
  ClipboardCheck,
  TrendingUp,
  Users,
  Briefcase,
  Building2
};

const SolutionsMegaMenu = ({ isOpen, onClose, clearCloseTimer, scheduleClose }) => {
  const { language } = useLanguage();
  const [isAnimating, setIsAnimating] = useState(false);
  const [pressedIndex, setPressedIndex] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
    } else {
      setIsAnimating(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    
    const handleClickOutside = (e) => {
      const megaMenu = document.getElementById('solutions-mega');
      const solutionsBtn = document.querySelector('button[aria-haspopup="true"]');
      if (megaMenu && !megaMenu.contains(e.target) && !solutionsBtn?.contains(e.target)) {
        onClose();
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen, onClose]);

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

  const getItemRoute = (pillarId, itemName, anchor) => {
    // Map specific items to their pages
    const itemRoutes = {
      'Executive Search': 'ExecutiveSearch',
      'Búsqueda Ejecutiva': 'ExecutiveSearch',
      'Professional Recruitment': 'AcquisitionSearchProfessionalRecruitment',
      'Reclutamiento Profesional': 'AcquisitionSearchProfessionalRecruitment',
      'Interim Management': 'ExecutiveSearchInterim',
      'Gestión Interina': 'ExecutiveSearchInterim',
      'Market Mapping': 'ExecutiveSearchTalentMapping',
      'Mapeo de Mercado': 'ExecutiveSearchTalentMapping',
      'Executive Assessment': 'Assessment',
      'Evaluación Ejecutiva': 'Assessment'
    };
    
    if (itemRoutes[itemName]) return itemRoutes[itemName];
    
    // If anchor provided, append to pillar route
    const baseRoute = getPillarRoute(pillarId);
    if (anchor) {
      return `${baseRoute}#${anchor}`;
    }
    
    // Default to pillar landing page
    return baseRoute;
  };

  const Icon = (iconName) => iconMap[iconName] || Search;

  return (
    <div 
      id="solutions-mega"
      role="menu"
      className={`absolute left-0 right-0 top-full bg-gradient-to-b from-[#0e1726] to-[#0a1220] text-white shadow-2xl border-t border-white/10 transition-all duration-300 ease-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}
      style={{ visibility: isOpen ? 'visible' : 'hidden' }}
      onMouseEnter={clearCloseTimer}
      onMouseLeave={scheduleClose}
    >
      <div className="py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {SOLUTIONS_MENU.pillars.map((pillar, index) => {
            const PillarIcon = Icon(pillar.icon);
            const isPressed = pressedIndex === index;
            return (
              <Link
                key={pillar.id}
                to={createPageUrl(getPillarRoute(pillar.id))}
                onClick={onClose}
                onMouseDown={() => setPressedIndex(index)}
                onMouseUp={() => setTimeout(() => setPressedIndex(null), 100)}
                onMouseLeave={() => setPressedIndex(null)}
                role="menuitem"
                aria-label={`${pillar.label[language]} - ${pillar.tagline?.[language] || ''}`}
                className="group block focus:outline-2 focus:outline-blue-400 focus:outline-offset-2 rounded-xl p-4 border border-transparent hover:border-blue-500/30 hover:bg-white/[0.04] cursor-pointer"
                style={{
                  opacity: isAnimating ? 1 : 0,
                  transform: `translateY(${isAnimating ? 0 : 10}px) ${isPressed ? 'scale(0.98)' : 'scale(1)'}`,
                  transition: `opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1) ${index * 50}ms, transform 0.3s cubic-bezier(0.4, 0, 0.2, 1) ${index * 50}ms, background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease`,
                  boxShadow: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = `translateY(-4px) ${isPressed ? 'scale(0.98)' : 'scale(1)'}`;
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(59, 130, 246, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                  setPressedIndex(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.preventDefault();
                    onClose();
                    const solutionsBtn = document.querySelector('button[aria-haspopup="true"]');
                    if (solutionsBtn) solutionsBtn.focus();
                  } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    const next = e.currentTarget.nextElementSibling;
                    if (next) next.focus();
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const prev = e.currentTarget.previousElementSibling;
                    if (prev) prev.focus();
                  }
                }}
              >
                {/* Pillar Icon */}
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/15 to-blue-600/10 border border-blue-400/20 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-blue-600/20 group-hover:border-amber-400/50 transition-all duration-300 shadow-sm shadow-blue-500/5">
                    <PillarIcon className="w-6 h-6 text-blue-400 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300 ease-out" />
                  </div>
                </div>

                {/* Pillar Title */}
                <h3 className="text-white font-semibold text-base leading-snug tracking-wide uppercase group-hover:text-amber-400 transition-colors duration-300 mb-3" style={{ textShadow: 'none' }}>
                  {pillar.label[language]}
                </h3>

                {/* Tagline */}
                {pillar.tagline && (
                  <p className="text-white/60 text-sm leading-relaxed font-light group-hover:text-white/90 transition-all duration-300" style={{ textShadow: 'none' }}>
                    {pillar.tagline[language]}
                  </p>
                )}
              </Link>
            );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionsMegaMenu;