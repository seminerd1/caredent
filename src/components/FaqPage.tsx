import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  HelpCircle, 
  ChevronDown, 
  Search, 
  ArrowLeft, 
  Calendar, 
  Phone, 
  MessageSquare,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface FaqPageProps {
  onBackToHome: () => void;
  onGoToBooking: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onBackToHome, onGoToBooking }) => {
  const { lang, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Expanded list of FAQs for dedicated page
  const allFaqs = [
    ...t.faqs.items,
    {
      question: lang === 'en' ? 'Is root canal treatment painful?' : 'የጥርስ ሥር ሕክምና (Root Canal) ያመማል?',
      answer: lang === 'en'
        ? 'With modern local anesthesia and advanced dental techniques, root canal procedures are comfortable and virtually painless during treatment. Root canal therapy actually relieves the severe pain caused by tooth decay or infection.'
        : 'በዘመናዊ የአካባቢ ማደንዘዣ እና የጥርስ ሕክምና ዘዴዎች ምክንያት የጥርስ ሥር ሕክምና ወቅት ምንም ዓይነት ሕመም አይሰማም። የጥርስ ሥር ሕክምና በኢንፌክሽን ምክንያት የሚከሰተውን ከባድ ሕመም ለማስቆም የሚደረግ ሕክምና ነው።'
    },
    {
      question: lang === 'en' ? 'What should I do if I experience a sudden toothache?' : 'ድንገተኛ የጥርስ ሕመም ቢሰማኝ ምን ማድረግ አለብኝ?',
      answer: lang === 'en'
        ? 'Rinse your mouth gently with warm salt water, brush to clean food particles, and avoid pressing hard on the affected area. Contact Caredent at 091 058 5806 as soon as possible to schedule an assessment.'
        : 'አፍዎን በሚሞቅ የጨው ውሃ በረጋ መንፈስ ይጉመጠመጡ፣ የነቀዘውን ጥርስ አካባቢ በንጽህና ይቦርሹ። ለፈጣን የምርመራ ቀጠሮ በ 091 058 5806 ወደ Caredent ይደውሉ።'
    },
    {
      question: lang === 'en' ? 'Are clear aligners effective for straightening teeth?' : 'Clear Aligners ጥርስን ለማስተካከል ውጤታማ ናቸው?',
      answer: lang === 'en'
        ? 'Yes, custom-designed clear aligners are highly effective for correcting mild to moderate tooth crowding and spacing issues, providing a virtually invisible and removable alternative to traditional metal braces.'
        : 'አዎ፣ በልዩ ሁኔታ የተዘጋጁ Clear Aligners የጥርስ መጨናነቅንና ክፍተቶችን ለማስተካከል በጣም ውጤታማ ናቸው። ከባህላዊ ብሬሶች በተለየ መልኩ የማይታዩና ተነቃይ ናቸው።'
    }
  ];

  const filteredFaqs = allFaqs.filter(
    (item) =>
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Top Back Navigation Bar */}
        <div className="flex items-center justify-between border-b border-stone-800/80 pb-6">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 text-xs sm:text-sm font-medium transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'en' ? 'Back to Main Site' : 'ወደ መነሻ ገጽ ተመለስ'}</span>
          </button>

          <span className="text-xs text-teal-400 font-mono tracking-wider uppercase">
            Caredent Knowledge Base
          </span>
        </div>

        {/* Page Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>{t.faqs.title}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t.faqs.title}
          </h1>

          <p className="text-base sm:text-lg text-stone-300 font-normal leading-relaxed">
            {t.faqs.subtitle}
          </p>
        </div>

        {/* Search Filter Bar */}
        <div className="max-w-2xl mx-auto relative">
          <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search questions or keywords (e.g., cleaning, implants, whitening...)'
                : 'ጥያቄዎችን ወይም ቃላትን ይፈልጉ...'
            }
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-stone-900 border border-stone-800 text-white placeholder-stone-500 text-sm focus:outline-none focus:border-teal-400 transition-all shadow-xl"
          />
        </div>

        {/* FAQs Accordion List */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-stone-900 border border-stone-800 overflow-hidden shadow-lg transition-all"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-6 text-left font-semibold text-base sm:text-lg text-white hover:text-teal-300 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-teal-500/10 text-teal-400 text-xs flex items-center justify-center shrink-0 border border-teal-500/20">
                      Q{idx + 1}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-teal-400 transition-transform duration-200 shrink-0 ${
                      openIndex === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openIndex === idx && (
                  <div className="px-6 pb-6 pt-2 text-stone-300 text-sm sm:text-base border-t border-stone-800/60 leading-relaxed animate-in fade-in duration-150">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-stone-900 rounded-3xl border border-stone-800 text-stone-400 space-y-3">
              <HelpCircle className="w-10 h-10 text-stone-500 mx-auto" />
              <p className="text-sm font-medium">
                {lang === 'en' ? 'No matching questions found.' : 'ምንም የተዛመደ ጥያቄ አልተገኘም።'}
              </p>
            </div>
          )}
        </div>

        {/* CTA Card: Still Have Questions or Ready to Book? */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-stone-900 via-stone-900 to-teal-950/40 border border-stone-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-teal-400 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Ready for your appointment?</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {lang === 'en' ? 'Need Personalized Dental Advice?' : 'የግል የጥርስ ሕክምና ምክር ይፈልጋሉ?'}
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 max-w-xl">
              {lang === 'en'
                ? 'Our experienced team of dental specialists is here to help you get clear answers and personalized treatment.'
                : 'የእኛ የጥርስ ሕክምና ስፔሻሊስቶች ግልጽ ምላሽ እና ለፍላጎትዎ የተስማማ ሕክምና ለመስጠት ዝግጁ ናቸው።'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              onClick={onGoToBooking}
              className="px-6 py-3 rounded-full bg-teal-500 hover:bg-teal-400 text-stone-950 font-bold text-sm transition-all shadow-lg cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>{lang === 'en' ? 'Book Appointment' : 'ቀጠሮ ያስይዙ'}</span>
            </button>

            <a
              href="tel:0910585806"
              className="px-6 py-3 rounded-full bg-stone-800 hover:bg-stone-700 text-white font-medium text-sm border border-stone-700 transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-teal-400" />
              <span>091 058 5806</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FaqPage;
