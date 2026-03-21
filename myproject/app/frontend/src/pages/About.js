import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent } from '../components/ui/card';
import { Users, Target } from 'lucide-react';

const About = () => {
  const { t } = useLanguage();

  const teachers = [
    { name: 'Mr. Асар', languages: 'Chinese, Kazakh, Russian, English' },
    { name: 'Mr. Сейф', languages: 'Arabic, Turkish, English' },
  ];

  const developers = [
    { name: 'Торебек', role: 'Python Developer' },
    { name: 'Толеухан', role: 'Developer' },
    { name: 'Нурасыл', role: 'Developer' },
    { name: 'Saif', role: 'Developer' },
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="font-manrope font-extrabold text-4xl md:text-5xl mb-6 bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent" data-testid="about-title">
            {t('about.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t('about.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="border-2 border-primary/20 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center mr-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h2 className="font-manrope font-bold text-2xl">{t('about.mission_title')}</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.mission_text')}
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-secondary/20 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center mr-4">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <h2 className="font-manrope font-bold text-2xl">{t('about.team_title')}</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.description')}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-12">
          <h2 className="font-manrope font-bold text-3xl mb-8 text-center" data-testid="teachers-section">
            {t('about.teachers')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teachers.map((teacher, index) => (
              <Card key={index} className="hover:shadow-lg transition-all" data-testid={`teacher-card-${index}`}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                      {teacher.name.charAt(4)}
                    </div>
                    <div>
                      <h3 className="font-manrope font-bold text-xl mb-2">{teacher.name}</h3>
                      <p className="text-sm text-muted-foreground">{teacher.languages}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-manrope font-bold text-3xl mb-8 text-center" data-testid="developers-section">
            {t('about.developers')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {developers.map((dev, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all" data-testid={`developer-card-${index}`}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-white font-bold mx-auto mb-3">
                    {dev.name.charAt(0)}
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{dev.name}</h3>
                  <p className="text-sm text-muted-foreground">{dev.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
