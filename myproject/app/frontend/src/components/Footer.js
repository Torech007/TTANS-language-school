import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MessageCircle } from 'lucide-react';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-muted/30 border-t border-border mt-20" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4 font-manrope">TTANS Language School</h3>
            <p className="text-muted-foreground text-sm">
              {t('about.description')}
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">{t('nav.courses')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>English</li>
              <li>Arabic / العربية</li>
              <li>Turkish / Türkçe</li>
              <li>Chinese / 中文</li>
              <li>Kazakh / Қазақша</li>
              <li>Russian / Русский</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">{t('contact.reach_us')}</h4>
            <div className="space-y-3">
              <a 
                href="https://wa.me/" 
                className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="whatsapp-link"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a 
                href="https://t.me/" 
                className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="telegram-link"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 TTANS Language School. {t('contact.city')}</p>
        </div>
      </div>
    </footer>
  );
};
