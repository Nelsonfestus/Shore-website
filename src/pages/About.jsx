import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Award, Users, Globe, Target, TrendingUp, UserCheck, Building2, Briefcase, Trophy, Star, Calendar, Rocket } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';
import AnimatedCounter from '../components/home/AnimatedCounter';

export default function About() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const values = [
    {
      icon: Award,
      titleEN: 'Excellence',
      titleES: 'Excelencia',
      descEN: 'Unwavering commitment to quality in every engagement',
      descES: 'Compromiso inquebrantable con la calidad en cada compromiso'
    },
    {
      icon: Users,
      titleEN: 'Partnership',
      titleES: 'Colaboración',
      descEN: 'Building long-term relationships based on trust',
      descES: 'Construyendo relaciones a largo plazo basadas en confianza'
    },
    {
      icon: Globe,
      titleEN: 'Global Perspective',
      titleES: 'Perspectiva Global',
      descEN: 'Local expertise with worldwide reach',
      descES: 'Expertise local con alcance mundial'
    },
    {
      icon: Target,
      titleEN: 'Results-Driven',
      titleES: 'Orientados a Resultados',
      descEN: 'Measurable outcomes that drive business success',
      descES: 'Resultados medibles que impulsan el éxito empresarial'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">
      <section className="relative py-32 overflow-hidden">
        {/* Premium animated background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-amber-500 rounded-full blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/10 to-amber-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl('Home'))}
            className="text-gray-300 hover:text-white mb-8 -ml-4 transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {language === 'en' ? 'Back to Home' : 'Volver al Inicio'}
          </Button>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {language === 'en' ? 'About The Shore Group' : 'Acerca de The Shore Group'}
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-amber-500 rounded-full animate-in slide-in-from-left duration-1000"></div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(59, 130, 246) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                {language === 'en' ? 'Our Story: Six Decades of Excellence' : 'Nuestra Historia: Seis Décadas de Excelencia'}
              </h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  {language === 'en'
                    ? "Founded in 1960 by Dr. Aaron Shore and his wife Regina Shore, The Shore Group was built on a remarkable partnership that would pioneer executive search in Mexico."
                    : 'Fundado en 1960 por el Dr. Aaron Shore y su esposa Regina Shore, The Shore Group se construyó sobre una asociación extraordinaria que sería pionera en búsqueda ejecutiva en México.'}
                </p>

                <div className="my-8 py-8 px-8 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 border-l-4 border-amber-400 rounded-2xl shadow-2xl shadow-blue-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
                  <p className="text-2xl md:text-3xl text-white font-light italic text-center leading-relaxed relative z-10">
                    "{language === 'en'
                      ? 'Achieving the highest level of client satisfaction by forging extraordinary long-term partnerships.'
                      : 'Alcanzar el más alto nivel de satisfacción del cliente forjando asociaciones extraordinarias a largo plazo.'}"
                  </p>
                </div>

                <p>
                  {language === 'en'
                    ? "Dr. Aaron Shore, a decorated World War II Purple Heart recipient who served as a paratrooper in the Battle of the Bulge, overcame extraordinary challenges after being injured by a mine explosion in 1945. Aaron's determination led him to earn Mexico's second doctorate in Psychology at Mexico City College."
                    : 'El Dr. Aaron Shore, condecorado con el Corazón Púrpura en la Segunda Guerra Mundial por su servicio como paracaidista en la Batalla de las Ardenas, superó desafíos extraordinarios después de ser herido por la explosión de una mina en 1945. La determinación de Aaron lo llevó a obtener el segundo doctorado en Psicología de México en Mexico City College.'}
                </p>

                <p>
                  {language === 'en'
                    ? "Together with Regina, a visionary partner who shared his passion for transforming organizations through people, they established The Shore Group. Their combined expertise in psychology, business acumen, and unwavering commitment to excellence laid the foundation for what would become Mexico's most trusted talent solutions firm."
                    : 'Junto con Regina, una visionaria socia que compartía su pasión por transformar organizaciones a través de las personas, establecieron The Shore Group. Su experiencia combinada en psicología, visión empresarial y compromiso inquebrantable con la excelencia sentaron las bases de lo que se convertiría en la firma de soluciones de talento más confiable de México.'}
                </p>
              </div>
            </div>
            <div className="relative h-[500px] flex items-center justify-center p-4 group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-amber-500/10 rounded-3xl blur-2xl group-hover:scale-110 transition-transform duration-700"></div>
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/d6679268a_tjDS-vj1aHGZkm1M6QdZ0.png"
                alt="Shore Group History - Growth Tree"
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl relative z-10 group-hover:scale-105 transition-transform duration-500"
                style={{ filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.15))' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact Section */}
      <section className="py-24 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Premium background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-200 to-amber-200 mb-4">
              {language === 'en' ? 'Our Impact' : 'Nuestro Impacto'}
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-amber-500 rounded-full mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Calendar,
                numberEN: '65+',
                numberES: '65+',
                labelEN: 'Years of Excellence',
                labelES: 'Años de Excelencia',
                secondaryEN: 'Since 1960',
                secondaryES: 'Desde 1960',
                color: 'text-blue-600',
                bgColor: 'bg-blue-100'
              },
              {
                icon: UserCheck,
                numberEN: '40,000+',
                numberES: '40,000+',
                labelEN: 'Executives Placed',
                labelES: 'Ejecutivos Colocados',
                secondaryEN: '95%+ retention rate',
                secondaryES: '95%+ tasa de retención',
                color: 'text-teal-600',
                bgColor: 'bg-teal-100'
              },
              {
                icon: Users,
                numberEN: '3M+',
                numberES: '3M+',
                labelEN: 'People Employed',
                labelES: 'Personas Empleadas',
                secondaryEN: 'Throughout our history',
                secondaryES: 'A lo largo de nuestra historia',
                color: 'text-purple-600',
                bgColor: 'bg-purple-100'
              },
              {
                icon: Building2,
                numberEN: '1,000+',
                numberES: '1,000+',
                labelEN: 'Companies Served',
                labelES: 'Empresas Atendidas',
                secondaryEN: 'Leading organizations in Latin America',
                secondaryES: 'Organizaciones líderes en América Latina',
                color: 'text-amber-600',
                bgColor: 'bg-amber-100'
              },
              {
                icon: Briefcase,
                numberEN: '100+',
                numberES: '100+',
                labelEN: 'Top 500 Companies',
                labelES: 'Empresas Top 500',
                secondaryEN: "40% of Expansión's top 100",
                secondaryES: '40% del top 100 de Expansión',
                color: 'text-indigo-600',
                bgColor: 'bg-indigo-100'
              },
              {
                icon: Trophy,
                numberEN: '4',
                numberES: '4',
                labelEN: 'Fortune 20 Clients',
                labelES: 'Clientes Fortune 20',
                secondaryEN: 'Global leadership trust',
                secondaryES: 'Confianza de líderes globales',
                color: 'text-rose-600',
                bgColor: 'bg-rose-100'
              }
            ].map((stat, index) => {
              const Icon = stat.icon;
              const numValue = parseInt((language === 'en' ? stat.numberEN : stat.numberES).replace(/[^0-9]/g, '')) || 0;
              const suffix = (language === 'en' ? stat.numberEN : stat.numberES).replace(/[0-9]/g, '');
              
              return (
                <Card key={index} className="border-2 border-white/10 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl hover:border-blue-400/50 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-105 group">
                  <CardContent className="p-8 text-center">
                    <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl ${stat.bgColor} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 relative`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl"></div>
                      <Icon className={`w-10 h-10 ${stat.color} relative z-10`} />
                    </div>
                    <h3 className="text-3xl font-bold mb-2">
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                        <AnimatedCounter end={numValue} suffix={suffix} duration={2500} />
                      </span>
                      <br />
                      <span className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300">
                        {language === 'en' ? stat.labelEN : stat.labelES}
                      </span>
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {language === 'en' ? stat.secondaryEN : stat.secondaryES}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>



      {/* Our Values Section */}
      <section className="py-24 bg-gradient-to-b from-white via-blue-50/30 to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(59, 130, 246) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Our Values' : 'Nuestros Valores'}
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-amber-500 rounded-full mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-2 border-gray-200 hover:border-blue-400 bg-white hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:scale-105 hover:-translate-y-2 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardContent className="p-8 relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {language === 'en' ? value.titleEN : value.titleES}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {language === 'en' ? value.descEN : value.descES}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition & Leadership Section */}
      <section className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Recognition & Leadership' : 'Reconocimiento y Liderazgo'}
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-amber-500 rounded-full mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-blue-100 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 group hover:scale-105 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-10 relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center mb-6 shadow-2xl shadow-blue-500/40 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Award className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {language === 'en' ? 'Harvard Recognition' : 'Reconocimiento de Harvard'}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {language === 'en'
                    ? 'Harvard University recognition for self-management practices (only Mexican company)'
                    : 'Reconocimiento de Harvard University por prácticas de autogestión (única empresa mexicana)'}
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-100 hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 group hover:scale-105 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-10 relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6 shadow-2xl shadow-purple-500/40 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">
                  {language === 'en' ? 'Diversity Leadership' : 'Liderazgo en Diversidad'}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {language === 'en'
                    ? '62% women workforce with special programs for working mothers'
                    : '62% fuerza laboral femenina con programas especiales para madres trabajadoras'}
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-100 hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 group hover:scale-105 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-10 relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-6 shadow-2xl shadow-amber-500/40 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Star className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-amber-600 transition-colors">
                  {language === 'en' ? 'Industry Pioneer' : 'Pionero de la Industria'}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {language === 'en'
                    ? 'First executive search firm in Mexico'
                    : 'Primera firma de búsqueda ejecutiva en México'}
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-teal-100 hover:border-teal-400 hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-500 group hover:scale-105 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="p-10 relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center mb-6 shadow-2xl shadow-teal-500/40 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Globe className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-teal-600 transition-colors">
                  {language === 'en' ? 'Global Reach' : 'Alcance Global'}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {language === 'en'
                    ? "Serving 82% multinational clients including 4 of Mexico's top 10 companies"
                    : 'Atendiendo 82% clientes multinacionales incluyendo 4 de las 10 principales empresas de México'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-b from-[#0F1B2E] via-[#0A1628] to-[#0F1B2E] relative overflow-hidden">
        {/* Premium ambient glow effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-amber-200">
              {language === 'en' ? 'Ready to Transform Your Organization?' : '¿Listo para Transformar su Organización?'}
            </span>
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-amber-500 rounded-full mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            {language === 'en' 
              ? "Partner with Mexico's most trusted executive search and talent solutions firm."
              : 'Asóciese con la firma de búsqueda ejecutiva y soluciones de talento más confiable de México.'}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-10">
            <Button
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-gray-900 font-bold px-12 py-7 text-lg shadow-2xl shadow-amber-500/40 transition-all duration-500 hover:scale-110 hover:-translate-y-1 rounded-full"
              onClick={() => navigate(createPageUrl('Home') + '#contact')}
            >
              {language === 'en' ? 'Schedule Consultation' : 'Agendar Consulta'}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white/50 text-white hover:bg-white hover:text-gray-900 font-bold px-12 py-7 text-lg transition-all duration-500 hover:scale-110 hover:-translate-y-1 backdrop-blur-sm rounded-full hover:border-white"
              onClick={() => navigate(createPageUrl('Home') + '#contact')}
            >
              {language === 'en' ? 'Download Capabilities' : 'Descargar Portafolio'}
            </Button>
          </div>

          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-slate-900"></div>
              ))}
            </div>
            <p className="text-sm text-gray-300 font-medium">
              {language === 'en'
                ? 'Trusted by 1,000+ companies including 4 Fortune 20 organizations'
                : 'Confiado por más de 1,000 empresas, incluyendo 4 organizaciones Fortune 20'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}