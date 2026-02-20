import React, { useState, useEffect, useRef } from 'react';

export default function RotatingHeroBackground({ 
  backgrounds = [], 
  interval = 6000,
  transitionDuration = 1500,
  overlayStyles = [] // Array of overlay configs per image: { gradient: 'light' | 'dark', vignette: 'light' | 'none', kenBurns: true }
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef(null);

  // Parallax mouse tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (backgrounds.length <= 1) return;

    // Get duration for current slide (from overlayStyles or default interval)
    const currentDuration = overlayStyles[currentIndex]?.duration || interval;

    const timer = setTimeout(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % backgrounds.length);
        setTimeout(() => setIsTransitioning(false), 100);
      }, transitionDuration / 2);
    }, currentDuration);

    return () => clearTimeout(timer);
  }, [backgrounds.length, interval, transitionDuration, currentIndex, overlayStyles]);

  if (backgrounds.length === 0) return null;

  const currentBg = backgrounds[currentIndex];
  const nextIndex = (currentIndex + 1) % backgrounds.length;
  const nextBg = backgrounds[nextIndex];
  
  // Get overlay style for current image (default to 'dark' for photos)
  const currentOverlay = overlayStyles[currentIndex] || { gradient: 'dark', vignette: 'dark' };
  const useKenBurns = currentOverlay.kenBurns !== false; // Default to true
  
  const gradientStyles = {
    dark: {
      vertical: 'from-[#0A1628]/60 via-[#0A1628]/40 to-[#0A1628]/90',
      horizontal: 'from-[#0A1628]/50 via-transparent to-[#0A1628]/50',
      vignette: 'inset 0 0 200px 80px rgba(10, 22, 40, 0.7)'
    },
    light: {
      vertical: 'from-[#0A1628]/30 via-transparent to-[#0A1628]/50',
      horizontal: 'from-[#0A1628]/20 via-transparent to-[#0A1628]/20',
      vignette: 'inset 0 0 150px 50px rgba(10, 22, 40, 0.3)'
    },
    warm: {
      vertical: 'from-[#1a1510]/50 via-[#0A1628]/30 to-[#0A1628]/85',
      horizontal: 'from-[#0A1628]/40 via-transparent to-[#0A1628]/40',
      vignette: 'inset 0 0 220px 90px rgba(20, 15, 10, 0.6)',
      warmTint: true
    },
    cool: {
      vertical: 'from-[#0A1628]/55 via-[#0d1f35]/35 to-[#0A1628]/85',
      horizontal: 'from-[#0A1628]/45 via-transparent to-[#0A1628]/45',
      vignette: 'inset 0 0 200px 80px rgba(10, 22, 40, 0.65)',
      coolTint: true
    },
    neutral: {
      vertical: 'from-[#0A1628]/55 via-[#0A1628]/30 to-[#0A1628]/80',
      horizontal: 'from-[#0A1628]/35 via-transparent to-[#0A1628]/35',
      vignette: 'inset 0 0 180px 70px rgba(10, 22, 40, 0.5)'
    },
    blue: {
      vertical: 'from-[#0A1628]/70 via-[#0A1628]/30 to-[#0A1628]/85',
      horizontal: 'from-[#0A1628]/50 via-transparent to-[#0A1628]/50',
      vignette: 'inset 0 0 250px 100px rgba(10, 22, 40, 0.7)',
      blueTint: true
    },
    minimal: {
      vertical: 'from-[#0A1628]/50 via-[#0A1628]/40 to-[#0A1628]/70',
      horizontal: 'from-[#0A1628]/40 via-transparent to-[#0A1628]/40',
      vignette: 'inset 0 0 180px 80px rgba(10, 22, 40, 0.6)',
      blur: true
    }
  };
  
  const activeGradient = gradientStyles[currentOverlay.gradient] || gradientStyles.dark;
  
  // Parallax offset calculation
  const parallaxX = (mousePosition.x - 0.5) * 20;
  const parallaxY = (mousePosition.y - 0.5) * 20;

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes kenBurns {
          0% { transform: scale(1.05) translate(0, 0); }
          50% { transform: scale(1.15) translate(-1%, -1%); }
          100% { transform: scale(1.05) translate(0, 0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) translateX(20px); opacity: 0; }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
      `}</style>
      
      {/* Current background with Ken Burns + Parallax */}
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1500ms] ${activeGradient.blur ? 'blur-[2px]' : ''}`}
        style={{ 
          backgroundImage: `url('${currentBg}')`,
          opacity: isTransitioning ? 0 : (activeGradient.blur ? 0.7 : 1),
          transform: `scale(1.1) translate(${parallaxX}px, ${parallaxY}px)`,
          animation: useKenBurns ? `kenBurns ${interval * 1.5}ms ease-in-out infinite` : 'none',
          transition: 'transform 0.3s ease-out, opacity 1.5s ease'
        }}
      />
      
      {/* Next background (underneath, revealed during transition) */}
      {backgrounds.length > 1 && (
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('${nextBg}')`,
            transform: 'scale(1.1)',
            zIndex: -1
          }}
        />
      )}

      {/* Premium layered overlays - dynamic based on image type */}
      <div className={`absolute inset-0 bg-gradient-to-b ${activeGradient.vertical} transition-opacity duration-1000`} />
      <div className={`absolute inset-0 bg-gradient-to-r ${activeGradient.horizontal} transition-opacity duration-1000`} />
      
      {/* Vignette effect - dynamic */}
      <div className="absolute inset-0 transition-all duration-1000" style={{ boxShadow: activeGradient.vignette }} />
      
      {/* Floating particles overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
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
      
      {/* Pulsing glow overlay for abstract images */}
      {currentOverlay.gradient === 'minimal' && (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(217, 119, 6, 0.15) 0%, transparent 60%)',
            animation: 'pulseGlow 4s ease-in-out infinite'
          }}
        />
      )}

      {/* Warm tint for executive/leadership images */}
      {activeGradient.warmTint && (
        <>
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-multiply"
            style={{
              background: 'linear-gradient(180deg, rgba(30, 20, 10, 0.2) 0%, rgba(15, 10, 5, 0.1) 50%, rgba(10, 22, 40, 0.4) 100%)'
            }}
          />
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-soft-light"
            style={{
              background: 'radial-gradient(ellipse at 40% 40%, rgba(217, 119, 6, 0.12) 0%, transparent 60%)'
            }}
          />
        </>
      )}

      {/* Cool tint for architecture/modern images */}
      {activeGradient.coolTint && (
        <>
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-multiply"
            style={{
              background: 'linear-gradient(180deg, rgba(10, 20, 35, 0.25) 0%, rgba(15, 25, 40, 0.1) 50%, rgba(10, 22, 40, 0.35) 100%)'
            }}
          />
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-soft-light"
            style={{
              background: 'radial-gradient(ellipse at 60% 30%, rgba(100, 180, 255, 0.1) 0%, transparent 65%)'
            }}
          />
        </>
      )}

      {/* Blue tint for city/dramatic images */}
      {activeGradient.blueTint && (
        <>
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-multiply"
            style={{
              background: 'linear-gradient(180deg, rgba(10, 22, 40, 0.3) 0%, rgba(15, 27, 46, 0.15) 40%, rgba(10, 22, 40, 0.4) 100%)'
            }}
          />
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-soft-light"
            style={{
              background: 'radial-gradient(ellipse at 50% 30%, rgba(59, 130, 246, 0.15) 0%, transparent 70%)'
            }}
          />
        </>
      )}
      
      {/* Animated gradient shimmer */}
      <div 
        className="absolute inset-0 opacity-20 animate-shimmer" 
        style={{ 
          background: 'linear-gradient(45deg, transparent 30%, rgba(59, 130, 246, 0.15) 50%, transparent 70%)', 
          backgroundSize: '200% 200%' 
        }} 
      />
      
      {/* Subtle accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      {/* Slide indicators */}
      {backgrounds.length > 1 && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {backgrounds.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsTransitioning(true);
                setTimeout(() => {
                  setCurrentIndex(idx);
                  setTimeout(() => setIsTransitioning(false), 100);
                }, transitionDuration / 2);
              }}
              className={`h-1 rounded-full transition-all duration-500 ${
                idx === currentIndex 
                  ? 'w-8 bg-white' 
                  : 'w-4 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}