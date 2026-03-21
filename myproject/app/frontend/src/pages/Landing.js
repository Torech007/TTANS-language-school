import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { BookOpen, Users, Video, DollarSign, ArrowRight } from 'lucide-react';

const Landing = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Users,
      title: t('features.feature1_title'),
      description: t('features.feature1_desc'),
    },
    {
      icon: BookOpen,
      title: t('features.feature2_title'),
      description: t('features.feature2_desc'),
    },
    {
      icon: Video,
      title: t('features.feature3_title'),
      description: t('features.feature3_desc'),
    },
    {
      icon: DollarSign,
      title: t('features.feature4_title'),
      description: t('features.feature4_desc'),
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative py-20 md:py-32 overflow-hidden"
        data-testid="hero-section"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-indigo-50 opacity-60"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-violet-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="font-manrope font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight text-foreground">
                  {t('hero.title')}
                  <br />
                  <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                    {t('hero.subtitle')}
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  {t('hero.description')}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/courses">
                  <Button 
                    size="lg" 
                    className="rounded-full px-8 py-6 text-base font-semibold shadow-[0_4px_14px_0_rgba(139,92,246,0.39)] hover:scale-105 transition-transform"
                    data-testid="cta-button"
                  >
                    {t('hero.cta')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="rounded-full px-8 py-6 text-base font-semibold"
                  >
                    {t('nav.about')}
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1565598487929-b6aad2be0bc5?crop=entropy&cs=srgb&fm=jpg&q=85&w=800"
                  alt="Student learning online"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-violet-900/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white" data-testid="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-manrope font-bold text-3xl md:text-4xl tracking-tight mb-4">
              {t('features.title')}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index}
                  className="group hover:border-primary/20 transition-all duration-300 hover:shadow-lg"
                  data-testid={`feature-card-${index}`}
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-manrope font-semibold text-xl mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-violet-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-manrope font-bold text-3xl md:text-4xl mb-6">
            {t('hero.cta')}
          </h2>
          <p className="text-lg mb-8 text-violet-100">
            {t('hero.description')}
          </p>
          <Link to="/register">
            <Button 
              size="lg"
              variant="secondary"
              className="rounded-full px-8 py-6 text-base font-semibold hover:scale-105 transition-transform"
              data-testid="cta-register-button"
            >
              {t('nav.register')}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
