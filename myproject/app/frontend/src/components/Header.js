import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../../src/contexts/AuthContext';
import { useLanguage } from '../../../../../src/contexts/LanguageContext';
import { Button } from './ui/button';
import { Globe, LogOut, User } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

export const Header = () => {
  const { user, logout } = useAuth();
  const { t, currentLang, switchLanguage } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-border/50" data-testid="header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2" data-testid="logo-link">
            <div className="text-2xl font-extrabold font-manrope bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              TTANS
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="nav-home">
              {t('nav.home')}
            </Link>
            <Link to="/courses" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="nav-courses">
              {t('nav.courses')}
            </Link>
            <Link to="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="nav-about">
              {t('nav.about')}
            </Link>
            <Link to="/contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid="nav-contact">
              {t('nav.contact')}
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="rounded-full" data-testid="language-switcher">
                  <Globe className="h-4 w-4 mr-2" />
                  {currentLang.toUpperCase()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => switchLanguage('ru')} data-testid="lang-ru">
                  Русский
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchLanguage('kz')} data-testid="lang-kz">
                  Қазақша
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {user ? (
              <>
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm" className="rounded-full" data-testid="nav-dashboard">
                    <User className="h-4 w-4 mr-2" />
                    {user.name}
                  </Button>
                </Link>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleLogout}
                  className="rounded-full"
                  data-testid="logout-button"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  {t('nav.logout')}
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="rounded-full" data-testid="nav-login">
                    {t('nav.login')}
                  </Button>
                </Link>
                <Link to="/register">
                  <Button 
                    className="rounded-full px-6 py-2 font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_4px_14px_0_rgba(139,92,246,0.39)]"
                    size="sm"
                    data-testid="nav-register"
                  >
                    {t('nav.register')}
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
