import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TextReveal } from './TextReveal';
import clinicOfficeImg from '../assets/images/modern_clinic_office_1786476791744.jpg';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  AlertTriangle, 
  ChevronDown, 
  Calendar,
  User,
  Sparkles,
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  Send,
  ExternalLink
} from 'lucide-react';

interface ContactSectionProps {
  initialServiceId?: string;
  initialDoctorId?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialServiceId = '',
  initialDoctorId = '',
}) => {
  const { lang, t } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('09:00 AM');
  const [selectedService, setSelectedService] = useState(initialServiceId);
  const [selectedDoctor, setSelectedDoctor] = useState(initialDoctorId);
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [refNumber, setRefNumber] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialServiceId) setSelectedService(initialServiceId);
    if (initialDoctorId) setSelectedDoctor(initialDoctorId);
  }, [initialServiceId, initialDoctorId]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !phone.trim() || !preferredDate) {
      setErrorMsg(
        lang === 'en'
          ? 'Please fill in your name, phone number, and preferred date.'
          : 'እባክዎን ስምዎን፣ ስልክ ቁጥርዎን እና ቀኑን ይሙሉ::'
      );
      return;
    }

    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      const generatedRef = 'CD-' + Math.floor(100000 + Math.random() * 900000);
      setRefNumber(generatedRef);
      setIsSuccess(true);
    }, 1000);
  };

  const handleResetForm = () => {
    setIsSuccess(false);
    setFullName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setNotes('');
    setErrorMsg('');
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-stone-950 text-stone-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <TextReveal delay={0.05}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>{t.contact.badge}</span>
            </div>
          </TextReveal>

          <TextReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              {t.contact.title}
            </h2>
          </TextReveal>

          <TextReveal delay={0.15}>
            <p className="text-base sm:text-lg text-stone-400 font-normal">
              {t.contact.subtitle}
            </p>
          </TextReveal>
        </div>

        {/* Main 2-Column Equal Layout: Left (2 Info Boxes), Right (1 Big Appointment Form Box) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          
          {/* Left Column - 2 Info Boxes (50% Equal Width) */}
          <div className="space-y-6">
            
            {/* Box 1: Clinic Information */}
            <div className="p-8 rounded-3xl bg-stone-900 border border-stone-800 shadow-2xl space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-stone-800 pb-4">
                {t.contact.infoTitle}
              </h3>

              <div className="space-y-5 text-sm">
                
                {/* Clinic Location Link */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Clinic Location</h4>
                    <a 
                      href="https://maps.app.goo.gl/9HQjk88zZ4Rc6XXM7" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-stone-300 hover:text-teal-400 transition-colors text-xs sm:text-sm mt-0.5 leading-relaxed group"
                    >
                      <span>Kazanchis, Kazaddis BLD 7th floor, Addis Ababa</span>
                      <ExternalLink className="w-3.5 h-3.5 text-stone-500 group-hover:text-teal-400 shrink-0 transition-colors" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Phone Number & Inquiries</h4>
                    <a href="tel:+251910585806" className="text-stone-300 hover:text-teal-400 transition-colors text-xs sm:text-sm mt-0.5 font-mono block">
                      +251 910 585 806
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Working Hours</h4>
                    <p className="text-stone-300 text-xs sm:text-sm mt-0.5">
                      {t.contact.hoursVal}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Email Address</h4>
                    <a href="mailto:Caredentdentalcenter@gmail.com" className="text-stone-300 hover:text-teal-400 transition-colors text-xs sm:text-sm mt-0.5 font-mono block break-all">
                      {t.contact.emailVal}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Box 2: Clinic Location Preview */}
            <div className="rounded-3xl overflow-hidden border border-stone-800 bg-stone-900 h-64 relative shadow-2xl">
              <img
                src={clinicOfficeImg}
                alt="Caredent Speciality Dental Clinic Location Preview in Addis Ababa"
                className="w-full h-full object-cover filter brightness-[0.5]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-stone-950/40" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <MapPin className="w-8 h-8 text-teal-400 animate-bounce mb-1" />
                <p className="text-sm font-bold text-white">Caredent Speciality Dental Clinic</p>
                <p className="text-xs text-stone-300">Addis Ababa, Ethiopia</p>
              </div>
            </div>

          </div>

          {/* Right Column - 1 Big Appointment Booking Form (50% Equal Width) */}
          <div>
            
            <div id="booking-form" className="p-8 sm:p-10 rounded-3xl bg-stone-900/90 border border-stone-800 shadow-2xl relative overflow-hidden backdrop-blur-sm">
              <div className="flex items-center gap-3 border-b border-stone-800 pb-5 mb-6">
                <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-400">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{t.contact.formTitle}</h3>
                  <p className="text-xs text-stone-400 mt-0.5">
                    {lang === 'en'
                      ? 'Fill out the details below to schedule your visit directly.'
                      : 'የቀጠሮ ቅጹን በመሙላት ህክምናዎን ወዲያውኑ ያስይዙ::'}
                  </p>
                </div>
              </div>

              {isSuccess ? (
                <div className="text-center space-y-6 py-6 animate-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800/80 text-xs font-bold font-mono">
                      CONFIRMATION CODE: {refNumber}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-white">
                      {lang === 'en' ? 'Appointment Request Submitted!' : 'የቀጠሮ ጥያቄዎ በስኬት ተልኳል!'}
                    </h4>
                    <p className="text-stone-300 text-sm max-w-md mx-auto leading-relaxed">
                      {t.contact.successMessage}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-stone-800/60 border border-stone-700/80 text-xs text-stone-300 space-y-2 max-w-md mx-auto text-left">
                    <p><strong className="text-white">{t.contact.fullName}:</strong> {fullName}</p>
                    <p><strong className="text-white">{t.contact.phone}:</strong> {phone}</p>
                    <p><strong className="text-white">{t.contact.preferredDate}:</strong> {preferredDate} ({preferredTime})</p>
                  </div>

                  <button
                    onClick={handleResetForm}
                    className="px-8 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-stone-950 font-bold text-sm transition-all shadow-lg cursor-pointer"
                  >
                    {lang === 'en' ? 'Book Another Appointment' : 'ሌላ ቀጠሮ ያስይዙ'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  
                  {errorMsg && (
                    <div className="p-3.5 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-200 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-teal-400" />
                      <span>{t.contact.fullName} *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={lang === 'en' ? 'e.g. Abebe Kebede' : 'ምሳሌ፡ አበበ ከበደ'}
                      className="w-full px-4 py-3 rounded-xl bg-stone-800/90 border border-stone-700/90 text-white text-sm focus:outline-none focus:border-teal-400 transition-colors"
                    />
                  </div>

                  {/* Phone & Email Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-teal-400" />
                        <span>{t.contact.phone} *</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+251 910 585 806"
                        className="w-full px-4 py-3 rounded-xl bg-stone-800/90 border border-stone-700/90 text-white text-sm focus:outline-none focus:border-teal-400 transition-colors font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-teal-400" />
                        <span>{t.contact.email}</span>
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-stone-800/90 border border-stone-700/90 text-white text-sm focus:outline-none focus:border-teal-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service & Doctor Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                        <span>{t.contact.selectService}</span>
                      </label>
                      <select
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-stone-800/90 border border-stone-700/90 text-white text-sm focus:outline-none focus:border-teal-400 transition-colors cursor-pointer"
                      >
                        <option value="">{lang === 'en' ? '-- Select Dental Service --' : '-- የጥርስ አገልግሎት ይምረጡ --'}</option>
                        {t.services.items.map((serv) => (
                          <option key={serv.id} value={serv.id}>
                            {serv.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                        <Stethoscope className="w-3.5 h-3.5 text-teal-400" />
                        <span>{t.contact.selectDoctor}</span>
                      </label>
                      <select
                        value={selectedDoctor}
                        onChange={(e) => setSelectedDoctor(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-stone-800/90 border border-stone-700/90 text-white text-sm focus:outline-none focus:border-teal-400 transition-colors cursor-pointer"
                      >
                        <option value="">{lang === 'en' ? '-- Any Available Dentist --' : '-- ማንኛውም ክፍት የጥርስ ሀኪም --'}</option>
                        {t.doctors.items.map((doc) => (
                          <option key={doc.id} value={doc.id}>
                            {doc.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date & Time Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-teal-400" />
                        <span>{t.contact.preferredDate} *</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-stone-800/90 border border-stone-700/90 text-white text-sm focus:outline-none focus:border-teal-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-teal-400" />
                        <span>{t.contact.preferredTime}</span>
                      </label>
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-stone-800/90 border border-stone-700/90 text-white text-sm focus:outline-none focus:border-teal-400 transition-colors cursor-pointer"
                      >
                        <option value="09:00 AM">09:00 AM (ጠዋት 3:00)</option>
                        <option value="11:00 AM">11:00 AM (ጠዋት 5:00)</option>
                        <option value="02:00 PM">02:00 PM (ከሰዓት 8:00)</option>
                        <option value="04:00 PM">04:00 PM (ከሰዓት 10:00)</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                      {t.contact.notes}
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={lang === 'en' ? 'Describe symptoms (e.g. toothache, sensitivity, whitening request...)' : 'የሚሰማዎትን የጥርስ ምልክት ይግለጹ...'}
                      className="w-full px-4 py-3 rounded-xl bg-stone-800/90 border border-stone-700/90 text-white text-sm focus:outline-none focus:border-teal-400 transition-colors"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white font-bold text-base shadow-lg shadow-teal-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <span>{t.contact.submittingBtn}</span>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>{t.contact.submitBtn}</span>
                      </>
                    )}
                  </button>

                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;