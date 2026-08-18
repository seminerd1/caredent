import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Phone, MapPin, Globe, Facebook, Instagram, Mail } from 'lucide-react';
import logoImg from '../assets/images/caredent_logo_1786479971708.jpg';

interface FooterProps {
  onSelectPage?: (page: 'home' | 'faq', anchor?: string) => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800 text-xs sm:text-sm pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          
          {/* Brand & Mission */}
          <div className="space-y-4">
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

            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-xl">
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

          {/* Location & Contact */}
          <div className="space-y-3 md:justify-self-end">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">{t.footer.contactTitle}</h4>
            <div className="space-y-2 text-stone-300 text-xs sm:text-sm">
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