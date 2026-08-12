import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe, Menu, X } from 'lucide-react';
import logoImg from '../assets/images/caredent_logo_1786479971708.jpg';

interface HeaderProps {
  onOpenAppointment?: () => void;
  onSelectPage?: (page: 'home' | 'faq', anchor?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAppointment, onSelectPage }) => {
  const { lang, toggleLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolledHalfway, setIsScrolledHalfway] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger background bar after scrolling 40% down the hero section
      const heroThreshold = window.innerHeight * 0.4;
      if (window.scrollY > heroThreshold) {
        setIsScrolledHalfway(true);
      } else {
        setIsScrolledHalfway(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.about, href: '#about', isFaq: false },
    { name: t.nav.services, href: '#services', isFaq: false },
    { name: t.nav.visionTest, href: '#vision-test', isFaq: false },
    { name: t.nav.doctors, href: '#doctors', isFaq: false },
    { name: t.nav.testimonials, href: '#testimonials', isFaq: false },
    { name: t.nav.contact, href: '#contact', isFaq: false },
    { name: lang === 'am' ? 'ጥያቄዎች (FAQ)' : 'FAQs', href: '#faq', isFaq: true },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isFaq: boolean) => {
    if (isFaq) {
      e.preventDefault();
      if (onSelectPage) onSelectPage('faq');
    } else {
      if (onSelectPage) onSelectPage('home', href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 text-white transition-all duration-500 ${
        isScrolledHalfway
          ? 'bg-[#140f0c]/85 backdrop-blur-md border-b border-[#2a1f18]/60 shadow-xl'
          : 'bg-transparent border-0 shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand Name */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (onSelectPage) onSelectPage('home', '#');
            }}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <img
              src={logoImg}
              alt="Caredent Logo"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-cover group-hover:scale-105 transition-all"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-medium tracking-tight text-white leading-tight">
                {lang === 'am' ? 'ኬር ዴንት' : 'Caredent'}
              </span>
              <span className="text-[10px] text-stone-300/80 font-light tracking-wider uppercase">
                {lang === 'am' ? 'ልዩ የጥርስ ሕክምና ማዕከል' : 'Speciality Dental Clinic'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2 text-xs font-normal text-stone-200">
            {navLinks.map((link, idx) => (
              <React.Fragment key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.isFaq)}
                  className={`hover:text-white transition-colors py-1 px-1.5 rounded-md hover:bg-white/10 cursor-pointer ${
                    link.isFaq ? 'text-teal-400 font-medium' : ''
                  }`}
                >
                  {link.name}
                </a>
                {idx < navLinks.length - 1 && (
                  <span className="text-stone-400/60 font-bold text-[10px] select-none">•</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3">
            {/* Language Toggle Pill */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-black/30 hover:bg-black/50 text-stone-200 border border-white/10 transition-all cursor-pointer backdrop-blur-sm"
              title={t.nav.toggleLangLabel}
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{lang === 'en' ? 'አማርኛ' : 'English'}</span>
            </button>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full bg-black/30 text-stone-200 hover:bg-black/50 border border-white/10 cursor-pointer backdrop-blur-sm"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#140f0c]/95 backdrop-blur-md border-b border-[#2a1f18] px-6 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                setMobileMenuOpen(false);
                handleNavClick(e, link.href, link.isFaq);
              }}
              className="block py-2 text-sm font-medium text-stone-200 hover:text-white border-b border-stone-800/40"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;