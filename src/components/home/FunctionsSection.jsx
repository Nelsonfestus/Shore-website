import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../LanguageContext';

export default function FunctionsSection() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [openPopover, setOpenPopover] = useState(null);

  const functions = [
    {
      nameEN: 'Finance & Accounting',
      nameES: 'Finanzas y Contabilidad',
      roles: [
        { en: 'CFO / VP Finance', es: 'CFO / VP Finanzas' },
        { en: 'Controller', es: 'Controlador' },
        { en: 'FP&A Director', es: 'Director FP&A' },
        { en: 'Treasury Lead', es: 'Líder de Tesorería' },
        { en: 'Tax Manager', es: 'Gerente de Impuestos' }
      ]
    },
    {
      nameEN: 'Technology',
      nameES: 'Tecnología',
      roles: [
        { en: 'CTO / CIO', es: 'CTO / CIO' },
        { en: 'VP Engineering', es: 'VP Ingeniería' },
        { en: 'Head of Data', es: 'Director de Datos' },
        { en: 'Cybersecurity Lead', es: 'Líder de Ciberseguridad' },
        { en: 'Product Manager', es: 'Product Manager' }
      ]
    },
    {
      nameEN: 'Operations',
      nameES: 'Operaciones',
      roles: [
        { en: 'COO', es: 'COO' },
        { en: 'Supply Chain VP', es: 'VP Cadena de Suministro' },
        { en: 'Plant Manager', es: 'Gerente de Planta' },
        { en: 'Continuous Improvement', es: 'Mejora Continua' },
        { en: 'Procurement Director', es: 'Director de Compras' }
      ]
    },
    {
      nameEN: 'HR',
      nameES: 'RH',
      roles: [
        { en: 'CHRO', es: 'CHRO' },
        { en: 'Talent Acquisition Head', es: 'Director de Adquisición de Talento' },
        { en: 'Compensation & Benefits', es: 'Compensación y Beneficios' },
        { en: 'Learning & Development', es: 'Aprendizaje y Desarrollo' },
        { en: 'HR Business Partner', es: 'HR Business Partner' }
      ]
    },
    {
      nameEN: 'Legal',
      nameES: 'Legal',
      roles: [
        { en: 'General Counsel', es: 'Director Jurídico' },
        { en: 'Corporate Legal', es: 'Legal Corporativo' },
        { en: 'Compliance Officer', es: 'Oficial de Cumplimiento' },
        { en: 'IP & Contracts', es: 'PI y Contratos' },
        { en: 'Litigation Lead', es: 'Líder de Litigios' }
      ]
    },
    {
      nameEN: 'Marketing',
      nameES: 'Marketing',
      roles: [
        { en: 'CMO', es: 'CMO' },
        { en: 'Brand Director', es: 'Director de Marca' },
        { en: 'Digital Marketing Head', es: 'Director de Marketing Digital' },
        { en: 'Growth Marketing', es: 'Growth Marketing' },
        { en: 'Communications Lead', es: 'Líder de Comunicaciones' }
      ]
    }
  ];

  return (
    <section className="py-20 bg-[#0F1B2E] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {language === 'en' ? 'Functions We Serve' : 'Funciones que Atendemos'}
          </h2>
          <p className="text-gray-400 text-lg">
            {language === 'en' 
              ? 'Deep expertise across all critical business functions' 
              : 'Expertise profundo en todas las funciones críticas del negocio'}
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          {functions.map((func, index) => (
            <Popover 
              key={index} 
              open={openPopover === index} 
              onOpenChange={(open) => setOpenPopover(open ? index : null)}
            >
              <PopoverTrigger asChild>
                <Badge
                  variant="outline"
                  className="px-6 py-3 text-base font-medium border-2 border-white/20 bg-white/5 text-white hover:bg-amber-500/20 hover:border-amber-500/40 cursor-pointer transition-all duration-300 hover:scale-105"
                >
                  {language === 'en' ? func.nameEN : func.nameES}
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Badge>
              </PopoverTrigger>
              <PopoverContent className="w-80 bg-[#1A2F4A] border-2 border-amber-500/20 backdrop-blur-md">
                <div className="space-y-4">
                  <h3 className="font-semibold text-white text-lg border-b border-white/10 pb-2">
                    {language === 'en' ? 'Example Roles' : 'Roles de Ejemplo'}
                  </h3>
                  <ul className="space-y-2">
                    {func.roles.map((role, roleIndex) => (
                      <li key={roleIndex} className="text-gray-300 text-sm flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                        {language === 'en' ? role.en : role.es}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold"
                    onClick={() => {
                      setOpenPopover(null);
                      navigate(createPageUrl('Home') + '#contact');
                    }}
                  >
                    {language === 'en' ? 'Talk to an Expert' : 'Habla con un Experto'}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      </div>
    </section>
  );
}