import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, Search } from 'lucide-react';
import { createPageUrl } from '@/utils';
import { useLanguage } from '@/components/LanguageContext';

export default function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const currentPath = location.pathname;
    const lowercasePath = currentPath.toLowerCase();

    // If the path has uppercase letters, redirect to lowercase version
    if (currentPath !== lowercasePath) {
      navigate(lowercasePath, { replace: true });
    }
  }, [location.pathname, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1628] via-[#0e1f35] to-[#0A1628] flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-blue-500 mb-4">404</h1>
          <h2 className="text-3xl font-bold text-white mb-4">
            {language === 'es' ? 'Página no encontrada' : 'Page Not Found'}
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            {language === 'es' 
              ? 'Lo sentimos, la página que buscas no existe o ha sido movida.'
              : 'Sorry, the page you are looking for does not exist or has been moved.'}
          </p>
        </div>

        <div className="flex gap-4 justify-center flex-wrap">
          <Button
            size="lg"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold gap-2"
            onClick={() => navigate(createPageUrl('Home'))}
          >
            <Home className="w-5 h-5" />
            {language === 'es' ? 'Ir al inicio' : 'Go Home'}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10 gap-2"
            onClick={() => navigate(createPageUrl('About'))}
          >
            <Search className="w-5 h-5" />
            {language === 'es' ? 'Conocer más' : 'Learn More'}
          </Button>
        </div>
      </div>
    </div>
  );
}