import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { IntroSplash } from './components/IntroSplash'; // Import your IntroSplash component
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { VisionTest } from './components/VisionTest';
import { Doctors } from './components/Doctors';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ParallaxBanner } from './components/ParallaxBanner';
import { FaqPage } from './components/FaqPage';

export function MainAppContent() {
  const [showIntro, setShowIntro] = useState(true); // State to control intro display
  const [activePage, setActivePage] = useState<'home' | 'faq'>('home');
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [selectedDoctorId, setSelectedDoctorId] = useState('');

  const handleBooking = (serviceId = '', doctorId = '') => {
    if (activePage !== 'home') {
      setActivePage('home');
    }
    if (serviceId) setSelectedServiceId(serviceId);
    if (doctorId) setSelectedDoctorId(doctorId);

    setTimeout(() => {
      const bookingFormElem = document.getElementById('booking-form') || document.getElementById('contact');
      if (bookingFormElem) {
        bookingFormElem.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleSelectPage = (page: 'home' | 'faq', anchor?: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (page === 'home' && anchor && anchor !== '#') {
      setTimeout(() => {
        const elem = document.querySelector(anchor);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-white">
      {/* Intro Splash Overlay */}
      {showIntro && (
        <IntroSplash
          onComplete={() => setShowIntro(false)}
          onFinish={() => setShowIntro(false)}
        />
      )}

      {/* Navigation Bar */}
      <Header onSelectPage={handleSelectPage} />

      {/* Main Content: Either Home sections or Dedicated FAQ Page */}
      {activePage === 'faq' ? (
        <FaqPage
          onBackToHome={() => handleSelectPage('home')}
          onGoToBooking={() => handleBooking()}
        />
      ) : (
        <main>
          <Hero onOpenAppointment={() => handleBooking()} />
          <About />
          
          {/* Parallax Static Background Section 1: Digital Facility */}
          <ParallaxBanner variant="facility" onOpenAppointment={() => handleBooking()} />

          <Services onSelectServiceForBooking={(sId) => handleBooking(sId, '')} />
          <VisionTest onOpenAppointment={() => handleBooking()} />

          {/* Parallax Static Background Section 2: Smile Transformation */}
          <ParallaxBanner variant="smile" onOpenAppointment={() => handleBooking()} />

          <Doctors onBookWithDoctor={(docId) => handleBooking('', docId)} />
          <Testimonials />

          {/* Embedded Contact & Inline Booking Form Section */}
          <ContactSection
            initialServiceId={selectedServiceId}
            initialDoctorId={selectedDoctorId}
          />
        </main>
      )}

      {/* Footer */}
      <Footer onSelectPage={handleSelectPage} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainAppContent />
    </LanguageProvider>
  );
}