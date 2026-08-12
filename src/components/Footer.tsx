import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Phone, MapPin, Globe, ArrowUp, Facebook, Instagram, Mail } from 'lucide-react';
import logoImg from '../assets/images/caredent_logo_1786479971708.jpg';

interface FooterProps {
  onSelectPage?: (page: 'home' | 'faq', anchor?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectPage }) => {
  const { lang, toggleLang, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800 text-xs sm:text-sm pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-3 group">
              <img
                src={logoImg}
                alt="Caredent Logo"
                className="w-12 h-12 rounded-2xl object-cover border border-stone-700/80 group-hover:border-teal-400 transition-all shadow-lg"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="text-xl font-bold tracking-tight text-white block">
                  {lang === 'am' ? 'ኬር ዴንት' : 'Caredent'} <span className="text-teal-400 font-normal text-xs">| {lang === 'am' ? 'ልዩ የጥርስ ሕክምና ማዕከል' : 'Speciality Dental Clinic'}</span>
                </span>
                <p className="text-[11px] text-stone-400 font-medium">Kazanchis, Kazaddis BLD 7th floor, Addis Ababa</p>
              </div>
            </a>

            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
              {t.footer.aboutText}
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 pt-1">
              <a 
                href={t.footer.facebookUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-teal-400 hover:border-teal-500/50 transition-all flex items-center gap-2 text-xs font-medium"
              >
                <Facebook className="w-4 h-4 text-blue-500" />
                <span>Facebook</span>
              </a>

              <a 
                href={t.footer.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-teal-400 hover:border-teal-500/50 transition-all flex items-center gap-2 text-xs font-medium"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
                <span>Instagram</span>
              </a>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={toggleLang}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-stone-900 border border-stone-800 text-teal-300 hover:text-white transition-colors text-xs font-semibold cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-teal-400" />
                <span>{lang === 'en' ? 'ቋንቋ ይለውጡ (አማርኛ)' : 'Switch to English'}</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">{t.footer.quickLinks}</h4>
            <ul className="space-y-2 text-stone-300">
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); if (onSelectPage) onSelectPage('home', '#'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
                  className="hover:text-teal-400 transition-colors"
                >
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  onClick={() => { if (onSelectPage) onSelectPage('home', '#about'); }} 
                  className="hover:text-teal-400 transition-colors"
                >
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={() => { if (onSelectPage) onSelectPage('home', '#services'); }} 
                  className="hover:text-teal-400 transition-colors"
                >
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a 
                  href="#doctors" 
                  onClick={() => { if (onSelectPage) onSelectPage('home', '#doctors'); }} 
                  className="hover:text-teal-400 transition-colors"
                >
                  {t.nav.doctors}
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  onClick={() => { if (onSelectPage) onSelectPage('home', '#contact'); }} 
                  className="hover:text-teal-400 transition-colors font-semibold hover:underline"
                >
                  {t.nav.contact}
                </a>
              </li>
              <li>
                <a 
                  href="#faq" 
                  onClick={(e) => { e.preventDefault(); if (onSelectPage) onSelectPage('faq'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
                  className="hover:text-teal-400 transition-colors font-semibold text-teal-400"
                >
                  {lang === 'am' ? 'ተደጋጋሚ ጥያቄዎች (FAQ)' : 'FAQs'}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">{t.footer.servicesTitle}</h4>
            <ul className="space-y-2 text-stone-300">
              {t.services.items.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-teal-400 transition-colors line-clamp-1">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">{t.footer.contactTitle}</h4>
            <div className="space-y-2 text-stone-300 text-xs">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{t.contact.addressVal}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href="tel:+251910585806" className="hover:underline font-mono">+251 910 585 806</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href="mailto:Caredentdentalcenter@gmail.com" className="hover:underline font-mono break-all">Caredentdentalcenter@gmail.com</a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800/80 flex items-center justify-center text-xs text-stone-400 text-center">
          <p>{t.footer.rights}</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;