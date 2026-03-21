import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { MapPin, MessageCircle, Video } from 'lucide-react';

const Contact = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-manrope font-extrabold text-4xl md:text-5xl mb-4 bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent" data-testid="contact-title">
            {t('contact.title')}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t('contact.reach_us')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="hover:shadow-lg transition-all border-2 border-primary/20">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-manrope font-bold text-xl mb-2">{t('contact.city')}</h3>
              <p className="text-muted-foreground">{t('contact.online')}</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all border-2 border-secondary/20">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-4">
                <Video className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-manrope font-bold text-xl mb-2">Zoom / Google Meet</h3>
              <p className="text-muted-foreground">{t('features.feature3_desc')}</p>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-xl bg-gradient-to-br from-violet-50 to-indigo-50">
          <CardContent className="p-8">
            <h2 className="font-manrope font-bold text-2xl mb-6 text-center">
              {t('contact.reach_us')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a 
                href="https://wa.me/" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="whatsapp-button"
              >
                <Button 
                  variant="outline" 
                  className="w-full h-20 rounded-xl border-2 hover:border-primary hover:bg-primary/5 transition-all"
                >
                  <MessageCircle className="mr-3 h-6 w-6" />
                  <div className="text-left">
                    <div className="font-semibold">WhatsApp</div>
                    <div className="text-xs text-muted-foreground">{t('contact.reach_us')}</div>
                  </div>
                </Button>
              </a>

              <a 
                href="https://t.me/" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="telegram-button"
              >
                <Button 
                  variant="outline" 
                  className="w-full h-20 rounded-xl border-2 hover:border-primary hover:bg-primary/5 transition-all"
                >
                  <MessageCircle className="mr-3 h-6 w-6" />
                  <div className="text-left">
                    <div className="font-semibold">Telegram</div>
                    <div className="text-xs text-muted-foreground">{t('contact.reach_us')}</div>
                  </div>
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 text-center">
          <img
            src="https://images.unsplash.com/photo-1765436271393-16377d973d0e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200"
            alt="Almaty skyline"
            className="rounded-2xl shadow-2xl w-full h-64 object-cover"
          />
          <p className="mt-4 text-muted-foreground">{t('contact.city')}</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
