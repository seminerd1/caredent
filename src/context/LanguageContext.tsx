import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'am';

export interface Translations {
  // Navigation & General
  nav: {
    home: string;
    about: string;
    services: string;
    doctors: string;
    visionTest: string;
    testimonials: string;
    contact: string;
    bookAppointment: string;
    emergencyHotline: string;
    workingHours: string;
    location: string;
    toggleLangLabel: string;
  };

  // Hero Section
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    bookNowBtn: string;
    exploreServicesBtn: string;
    quickTestBtn: string;
    statPatients: string;
    statPatientsLabel: string;
    statYears: string;
    statYearsLabel: string;
    statSuccessRate: string;
    statSuccessLabel: string;
    statSpecialists: string;
    statSpecialistsLabel: string;
  };

  // About Section
  about: {
    badge: string;
    title: string;
    subtitle: string;
    paragraph1: string;
    paragraph2: string;
    featuresTitle: string;
    feature1Title: string;
    feature1Desc: string;
    feature2Title: string;
    feature2Desc: string;
    feature3Title: string;
    feature3Desc: string;
    feature4Title: string;
    feature4Desc: string;
    readMoreBtn: string;
  };

  // Services Section
  services: {
    badge: string;
    title: string;
    subtitle: string;
    learnMore: string;
    closeModal: string;
    bookThisService: string;
    items: Array<{
      id: string;
      title: string;
      shortDesc: string;
      fullDesc: string;
      symptoms: string[];
      treatments: string[];
      iconName: string;
    }>;
  };

  // Interactive Dental Health Check
  visionTest: {
    badge: string;
    title: string;
    subtitle: string;
    startBtn: string;
    restartBtn: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    resultTitle: string;
    resultGood: string;
    resultCheckupNeeded: string;
    consultDoctorBtn: string;
  };

  // Doctors Section
  doctors: {
    badge: string;
    title: string;
    subtitle: string;
    experienceYears: string;
    bookDocBtn: string;
    items: Array<{
      id: string;
      name: string;
      title: string;
      specialty: string;
      qualifications: string;
      experience: string;
      bio: string;
      image: string;
    }>;
  };

  // Testimonials Section
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      name: string;
      role: string;
      procedure: string;
      comment: string;
      rating: number;
    }>;
  };

  // Appointment & Contact
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    formTitle: string;
    fullName: string;
    phone: string;
    email: string;
    preferredDate: string;
    preferredTime: string;
    selectService: string;
    selectDoctor: string;
    notes: string;
    submitBtn: string;
    submittingBtn: string;
    successMessage: string;
    infoTitle: string;
    addressVal: string;
    phoneVal: string;
    emailVal: string;
    hoursVal: string;
    emergencyVal: string;
  };

  // FAQs
  faqs: {
    title: string;
    subtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };

  // Footer
  footer: {
    aboutText: string;
    quickLinks: string;
    servicesTitle: string;
    contactTitle: string;
    rights: string;
    emergencyNotice: string;
    facebookUrl: string;
    instagramUrl: string;
  };
}

export const translations: Record<Language, Translations> = {
  // ============================================================
  // ENGLISH
  // ============================================================
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Dental Services',
      doctors: 'Our Specialists',
      visionTest: 'Dental Check',
      testimonials: 'Patient Stories',
      contact: 'Contact Us',
      bookAppointment: 'Book Appointment',
      emergencyHotline: '091 058 5806',
      workingHours: 'Mon - Sat: 8:30 AM - 7:00 PM',
      location: 'Addis Ababa, Ethiopia',
      toggleLangLabel: 'ቋንቋ ቀይር (Amharic)',
    },

    hero: {
      badge: 'Advanced Dental Care in Addis Ababa',
      titleLine1: 'Precision Dentistry.',
      titleLine2: 'Confident Smiles.',
      subtitle:
        'Experience modern dental care built around precision, comfort, and your long-term oral health. From preventive care to implants, orthodontics, restorative and cosmetic dentistry — our specialists are here to help you smile with confidence.',
      bookNowBtn: 'Book Your Appointment',
      exploreServicesBtn: 'Explore Dental Services',
      quickTestBtn: 'Take Our 1-Min Dental Check',
      statPatients: '1000+',
      statPatientsLabel: 'Patient Smiles',
      statYears: '5+',
      statYearsLabel: 'Years of Experience',
      statSuccessRate: '95.8%',
      statSuccessLabel: 'Treatment Success',
      statSpecialists: '5+',
      statSpecialistsLabel: 'Dental Specialists',
    },

    about: {
      badge: 'Why Caredent',
      title: 'Where Expertise Meets Exceptional Dental Care',
      subtitle:
        'A modern dental clinic committed to raising the standard of oral healthcare in Addis Ababa.',
      paragraph1:
        'Caredent Speciality Dental Clinic brings together experienced dental professionals, modern technology, and a patient-first approach to deliver comprehensive dental care. Every treatment is planned with attention to precision, safety, comfort, and the individual needs of each patient.',
      paragraph2:
        'From routine preventive care to complex restorative treatments, implants, orthodontics, root canal therapy, and cosmetic dentistry, our team is focused on helping you achieve a healthier mouth and a confident smile in a professional and welcoming environment.',
      featuresTitle: 'The Caredent Difference',
      feature1Title: 'Modern Dental Technology',
      feature1Desc:
        'We use modern diagnostic and treatment technologies to support accurate planning and efficient, comfortable dental care.',
      feature2Title: 'Experienced Specialists',
      feature2Desc:
        'Our dental team brings specialized knowledge and clinical experience across multiple areas of modern dentistry.',
      feature3Title: 'Safety & Hygiene First',
      feature3Desc:
        'Strict sterilization and infection-control procedures are an essential part of every patient visit.',
      feature4Title: 'Comfort-Centered Care',
      feature4Desc:
        'We create a calm, respectful environment where patients can feel informed, comfortable, and confident throughout treatment.',
      readMoreBtn: 'Meet Our Dental Team',
    },

    services: {
      badge: 'Expert Dental Care',
      title: 'Complete Dental Care Under One Roof',
      subtitle:
        'Comprehensive dental solutions designed to protect your oral health, restore function, and give you a smile you can feel confident about.',
      learnMore: 'Explore Treatment Details',
      closeModal: 'Close',
      bookThisService: 'Book This Treatment',

      items: [
        {
          id: 'implants',
          title: 'Dental Implants & Restorations',
          shortDesc:
            'Restore missing teeth with carefully planned implant and restorative solutions designed for function, comfort, and a natural appearance.',
          fullDesc:
            'Dental implants can provide a strong foundation for replacing missing teeth. Our team evaluates your oral health, bone condition, and individual needs before developing a personalized treatment plan for single-tooth replacement, bridges, or full-arch restoration.',
          symptoms: [
            'Missing one or more teeth',
            'Difficulty chewing comfortably',
            'Loose or uncomfortable removable dentures',
          ],
          treatments: [
            'Single tooth implants',
            'Implant-supported bridges',
            'Full-arch implant restoration',
          ],
          iconName: 'Sparkles',
        },

        {
          id: 'orthodontics',
          title: 'Orthodontics & Clear Aligners',
          shortDesc:
            'Improve tooth alignment and bite with modern braces and clear aligner solutions tailored to your smile.',
          fullDesc:
            'Our orthodontic care addresses common alignment and bite concerns such as crowding, spacing, and bite irregularities. Treatment options may include traditional braces, ceramic braces, and clear aligners depending on your individual needs.',
          symptoms: [
            'Crooked or crowded teeth',
            'Gaps between teeth',
            'Bite or jaw alignment concerns',
          ],
          treatments: [
            'Traditional braces',
            'Ceramic braces',
            'Clear aligners',
            'Retainer care',
          ],
          iconName: 'Smile',
        },

        {
          id: 'whitening-cosmetic',
          title: 'Cosmetic Dentistry & Teeth Whitening',
          shortDesc:
            'Enhance the appearance of your smile with professional whitening, veneers, and personalized cosmetic dental treatments.',
          fullDesc:
            'Cosmetic dentistry focuses on improving the appearance of your smile while maintaining appropriate dental function and health. Depending on your goals, treatment may include professional teeth whitening, veneers, composite restorations, and digital smile planning.',
          symptoms: [
            'Stained or discolored teeth',
            'Chipped or uneven teeth',
            'Cosmetic concerns about your smile',
          ],
          treatments: [
            'Professional teeth whitening',
            'Porcelain and composite veneers',
            'Digital smile design',
            'Cosmetic restorations',
          ],
          iconName: 'Sparkles',
        },

        {
          id: 'root-canal',
          title: 'Root Canal Therapy',
          shortDesc:
            'Protect and preserve natural teeth affected by infection or deep decay with modern endodontic treatment.',
          fullDesc:
            'Root canal therapy is designed to treat infection or inflammation inside a tooth while preserving the natural tooth whenever possible. Our team uses modern endodontic techniques to provide careful, precise treatment focused on patient comfort.',
          symptoms: [
            'Persistent or severe tooth pain',
            'Sensitivity to hot or cold',
            'Swelling or tenderness around a tooth',
          ],
          treatments: [
            'Root canal therapy',
            'Tooth restoration after treatment',
            'Dental crown placement when indicated',
          ],
          iconName: 'ShieldAlert',
        },

        {
          id: 'cleaning-scaling',
          title: 'Dental Cleaning, Scaling & Polishing',
          shortDesc:
            'Professional cleaning to remove plaque and tartar, support healthy gums, and keep your smile fresh and clean.',
          fullDesc:
            'Professional dental cleaning helps remove plaque, tartar, and surface stains that regular brushing may not completely eliminate. Regular preventive visits can support gum health, fresh breath, and better long-term oral hygiene.',
          symptoms: [
            'Bleeding while brushing',
            'Persistent bad breath',
            'Visible tartar buildup',
          ],
          treatments: [
            'Professional scaling',
            'Dental polishing',
            'Preventive gum care',
            'Oral hygiene guidance',
          ],
          iconName: 'Activity',
        },

        {
          id: 'pediatric-dental',
          title: 'Pediatric Dentistry',
          shortDesc:
            'Gentle, child-friendly dental care designed to build healthy habits and positive dental experiences from an early age.',
          fullDesc:
            'Our pediatric dental care focuses on prevention, early detection, and comfortable treatment for children. We help young patients develop healthy oral-care habits while providing age-appropriate treatments in a welcoming environment.',
          symptoms: [
            'Child tooth pain',
            'Early signs of tooth decay',
            'Concerns about developing teeth or oral habits',
          ],
          treatments: [
            'Fluoride treatment',
            'Dental sealants',
            'Pediatric fillings',
            'Preventive dental care',
          ],
          iconName: 'Baby',
        },
      ],
    },

    visionTest: {
      badge: 'Interactive Dental Assessment',
      title: 'Know Your Smile. Take the 1-Minute Dental Check.',
      subtitle:
        'Answer a few simple questions about sensitivity, gum health, and your smile goals. This quick check can help you decide whether it is time to speak with a dental professional.',
      startBtn: 'Start Dental Check',
      restartBtn: 'Take the Check Again',
      step1Title: 'Step 1: Tooth Sensitivity',
      step1Desc:
        'Do you experience discomfort or sensitivity when having hot, cold, or sweet foods and drinks?',
      step2Title: 'Step 2: Gum Health',
      step2Desc:
        'Do your gums bleed, feel tender, or appear swollen when brushing or flossing?',
      step3Title: 'Step 3: Your Smile Goals',
      step3Desc:
        'What would you most like to improve about your oral health or smile?',
      resultTitle: 'Your Preliminary Dental Check Result',
      resultGood:
        'Your answers suggest that your current oral-care habits are on the right track. Continue regular brushing, flossing, and professional dental checkups.',
      resultCheckupNeeded:
        'Your answers suggest that a professional dental assessment may be helpful. Book a consultation with the Caredent team so we can properly evaluate your needs.',
      consultDoctorBtn: 'Book a Dental Consultation',
    },

    doctors: {
      badge: 'Meet Our Specialists',
      title: 'Experienced Professionals. Personalized Care.',
      subtitle:
        'Our dental specialists combine clinical experience, modern techniques, and a commitment to patient-centered care.',
      experienceYears: 'Years of Experience',
      bookDocBtn: 'Book Consultation',

      items: [
        {
          id: 'doc-1',
          name: 'Dr. Abel Tesfaye, DDS',
          title: 'Senior Dental Surgeon & Implantologist',
          specialty: 'Dental Implants & Oral Surgery',
          qualifications: 'DDS (AAU), Fellowship in Dental Implantology',
          experience: '12+ Years',
          bio:
            'Dr. Abel focuses on dental implant procedures and complex oral surgery, with an approach centered on careful planning, precision, patient safety, and natural-looking results.',
          image: '/src/assets/images/doctor_checking_patient_1786476779402.jpg',
        },

        {
          id: 'doc-2',
          name: 'Dr. Helen Mulugeta, DDS',
          title: 'Orthodontist & Cosmetic Specialist',
          specialty: 'Braces, Clear Aligners & Veneers',
          qualifications: 'DDS, MSc Orthodontics & Facial Orthopedics',
          experience: '10+ Years',
          bio:
            'Dr. Helen specializes in orthodontic and cosmetic care for patients seeking healthier alignment and a more confident smile through personalized treatment planning.',
          image:
            'https://images.unsplash.com/photo-1594824813566-78a933f2b602?auto=format&fit=crop&w=600&q=80',
        },

        {
          id: 'doc-3',
          name: 'Dr. Yared Worku, DDS',
          title: 'Endodontist & Restorative Dentist',
          specialty: 'Root Canal Therapy & Dental Crowns',
          qualifications: 'DDS, Post-Graduate Endodontics Specialist',
          experience: '9+ Years',
          bio:
            'Dr. Yared specializes in preserving natural teeth through modern root canal therapy and restorative dentistry, with a strong focus on precision and patient comfort.',
          image:
            'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        },
      ],
    },

    testimonials: {
      badge: 'Patient Experiences',
      title: 'Smiles That Speak for Themselves',
      subtitle:
        'Discover why patients choose Caredent for professional dental care, personalized treatment, and a comfortable experience.',

      items: [
        {
          id: 't-1',
          name: 'Biniam Girma',
          role: 'Architect',
          procedure: 'Dental Implant & Crown',
          comment:
            'I was initially nervous about getting an implant, but the team explained every step clearly and made me feel comfortable throughout the process. The result gave me back both function and confidence.',
          rating: 5,
        },

        {
          id: 't-2',
          name: 'Selamawit Kebede',
          role: 'Business Consultant',
          procedure: 'Teeth Whitening & Cosmetic Dentistry',
          comment:
            'The experience was professional from consultation to treatment. I loved how carefully the team listened to what I wanted and helped me achieve a brighter, more confident smile.',
          rating: 5,
        },

        {
          id: 't-3',
          name: 'Tewodros Kassaye',
          role: 'Teacher',
          procedure: 'Root Canal Therapy',
          comment:
            'I came in with significant tooth pain and was treated with patience and care. The team explained the procedure clearly, and I left feeling much more comfortable and confident about my dental health.',
          rating: 5,
        },
      ],
    },

    contact: {
      badge: 'Your Smile Starts Here',
      title: 'Take the Next Step Toward Better Dental Health',
      subtitle:
        'Whether you need a routine checkup, treatment for a dental concern, or want to improve your smile, our team is ready to help.',
      formTitle: 'Request Your Appointment',
      fullName: 'Full Name',
      phone: 'Phone Number',
      email: 'Email Address (Optional)',
      preferredDate: 'Preferred Date',
      preferredTime: 'Preferred Time',
      selectService: 'Choose a Dental Service',
      selectDoctor: 'Choose a Specialist (Optional)',
      notes: 'Tell us about your concern or treatment goals',
      submitBtn: 'Request Appointment',
      submittingBtn: 'Submitting Request...',
      successMessage:
        'Thank you! Your appointment request has been received by Caredent Speciality Dental Clinic. Our team will contact you at 091 058 5806 to confirm your appointment.',
      infoTitle: 'Clinic Information',
      addressVal: 'Addis Ababa, Ethiopia',
      phoneVal: '091 058 5806',
      emailVal: 'Caredentdentalcenter@gmail.com',
      hoursVal: 'Monday - Saturday: 8:30 AM - 7:00 PM',
      emergencyVal:
        'For urgent dental pain, trauma, or other dental emergencies, call 091 058 5806 for assistance.',
    },

    faqs: {
      title: 'Frequently Asked Questions',
      subtitle:
        'Clear answers to common questions about dental care, treatments, appointments, and maintaining a healthy smile.',

      items: [
        {
          question: 'How often should I have a professional dental cleaning?',
          answer:
            'Many patients benefit from professional cleaning and routine dental examinations every six months, although your dentist may recommend a different schedule depending on your oral-health needs.',
        },

        {
          question: 'How long can dental implants last?',
          answer:
            'Dental implants are designed to be a long-term tooth-replacement option. Their longevity depends on factors such as oral hygiene, overall health, the quality of the restoration, and regular professional care.',
        },

        {
          question: 'Is professional teeth whitening safe?',
          answer:
            'Professional whitening can be a safe cosmetic treatment when properly assessed and performed using appropriate products and techniques. Your dentist can determine whether whitening is suitable for your teeth and gums.',
        },

        {
          question: 'How can I book an appointment at Caredent?',
          answer:
            'You can request an appointment through our online booking form or contact Caredent directly at 091 058 5806. Our team will help you choose the appropriate service and appointment time.',
        },
      ],
    },

    footer: {
      aboutText:
        'Caredent Speciality Dental Clinic delivers modern, comprehensive dental care in Addis Ababa with a focus on clinical excellence, patient comfort, and confident smiles.',
      quickLinks: 'Quick Links',
      servicesTitle: 'Dental Services',
      contactTitle: 'Contact & Location',
      rights:
        '© 2026 Caredent Speciality Dental Clinic. All rights reserved.',
      emergencyNotice:
        'Call: 091 058 5806 | Email: Caredentdentalcenter@gmail.com',
      facebookUrl:
        'https://web.facebook.com/people/Caredent-Dental-Clinic/61586343257707/?_rdc=1&_rdr#',
      instagramUrl:
        'https://www.instagram.com/caredent.dentalclinic/',
    },
  },

  // ============================================================
  // AMHARIC
  // ============================================================
  am: {
    nav: {
      home: 'መነሻ',
      about: 'ስለ እኛ',
      services: 'የጥርስ ሕክምና',
      doctors: 'ባለሙያዎቻችን',
      visionTest: 'የጥርስ ምርመራ',
      testimonials: 'የታካሚዎች ልምድ',
      contact: 'ያግኙን',
      bookAppointment: 'ቀጠሮ ይያዙ',
      emergencyHotline: '091 058 5806',
      workingHours: 'ሰኞ - ቅዳሜ፡ ከጠዋቱ 2:30 - እስከ ምሽቱ 1:00',
      location: 'አዲስ አበባ፣ ኢትዮጵያ',
      toggleLangLabel: 'English (እንግሊዝኛ)',
    },

    hero: {
      badge: 'ዘመናዊ የጥርስ ሕክምና በአዲስ አበባ',
      titleLine1: 'ትክክለኛ የጥርስ ሕክምና።',
      titleLine2: 'በራስ መተማመን የሚሰጥ ፈገግታ።',
      subtitle:
        'በትክክለኛነት፣ በምቾት እና በረጅም ጊዜ የአፍ ጤናዎ ላይ የተመሠረተ ዘመናዊ የጥርስ ሕክምና ያግኙ። ከመከላከያ እንክብካቤ እስከ የጥርስ ተከላ፣ ብሬስ፣ የጥርስ ጥገና እና የውበት ሕክምና — ለተሻለ ጤና እና በራስ መተማመን ያለው ፈገግታ ከጎንዎ ነን።',
      bookNowBtn: 'ቀጠሮዎን ይያዙ',
      exploreServicesBtn: 'የጥርስ ሕክምናዎችን ይመልከቱ',
      quickTestBtn: 'የ1-ደቂቃ የጥርስ ምርመራ ይውሰዱ',
      statPatients: '1000+',
      statPatientsLabel: 'የታካሚዎች ፈገግታ',
      statYears: '5+',
      statYearsLabel: 'የልምድ ዓመታት',
      statSuccessRate: '95.8%',
      statSuccessLabel: 'የሕክምና ስኬት',
      statSpecialists: '5+',
      statSpecialistsLabel: 'የጥርስ ስፔሻሊስቶች',
    },

    about: {
      badge: 'ለምን ኬር ዴንት?',
      title: 'ልምድ እና የላቀ የጥርስ ሕክምና በአንድ ቦታ',
      subtitle:
        'በአዲስ አበባ የአፍ እና የጥርስ ጤና እንክብካቤን ወደ ከፍተኛ ደረጃ ለማምጣት የተሰማራ ዘመናዊ የጥርስ ሕክምና ማዕከል።',
      paragraph1:
        'ኬር ዴንት የጥርስ ሕክምና ልዩ ማዕከል ልምድ ያላቸውን የጥርስ ሕክምና ባለሙያዎች፣ ዘመናዊ ቴክኖሎጂን እና ታካሚን በማዕከል ያደረገ አቀራረብን በማጣመር ሁለገብ የጥርስ ሕክምና ያቀርባል። እያንዳንዱ ሕክምና ትክክለኛነትን፣ ደህንነትን፣ ምቾትን እና የእያንዳንዱን ታካሚ የግል ፍላጎት በመጠበቅ ይታቀዳል።',
      paragraph2:
        'ከመደበኛ የጥርስ ምርመራ እና መከላከያ እንክብካቤ እስከ ውስብስብ የጥርስ ጥገና፣ የጥርስ ተከላ፣ ብሬስ፣ የጥርስ ሥር ሕክምና እና የውበት ሕክምና ድረስ ቡድናችን ጤናማ አፍ እና በራስ መተማመን ያለው ፈገግታ እንዲኖርዎት በትጋት ይሰራል።',
      featuresTitle: 'የ ኬር ዴንት ልዩነት',
      feature1Title: 'ዘመናዊ የጥርስ ቴክኖሎጂ',
      feature1Desc:
        'ለትክክለኛ ምርመራ፣ የሕክምና ዕቅድ እና ምቹ አገልግሎት ዘመናዊ የምርመራና የሕክምና ቴክኖሎጂዎችን እንጠቀማለን።',
      feature2Title: 'ልምድ ያላቸው ስፔሻሊስቶች',
      feature2Desc:
        'የጥርስ ሕክምና ባለሙያዎቻችን በተለያዩ የዘመናዊ ጥርስ ሕክምና ዘርፎች የተለየ እውቀትና የሕክምና ልምድ አላቸው።',
      feature3Title: 'ለደህንነት እና ለንጽህና ቅድሚያ እንሰጣለን',
      feature3Desc:
        'ጥብቅ የመሳሪያ ማጽዳት፣ ማምከን እና የኢንፌክሽን መቆጣጠሪያ ሂደቶች በእያንዳንዱ የታካሚ ጉብኝት ወቅት ተግባራዊ ይደረጋሉ።',
      feature4Title: 'ምቾትን ያማከለ እንክብካቤ',
      feature4Desc:
        'ታካሚዎች በመረጃ የተደገፈ ውሳኔ እንዲወስኑ፣ ምቾት እንዲሰማቸው እና በሕክምናቸው ላይ እምነት እንዲኖራቸው ረጋ ያለ እና ሙያዊ አካባቢ እንፈጥራለን።',
      readMoreBtn: 'የጥርስ ሕክምና ቡድናችንን ይወቁ',
    },

    services: {
      badge: 'የባለሙያ የጥርስ ሕክምና',
      title: 'ሁሉንም የጥርስ እንክብካቤ በአንድ ቦታ',
      subtitle:
        'የጥርስ ጤናዎን ለመጠበቅ፣ የጥርስ ሥራን ለማስመለስ እና በራስ መተማመን ያለው ፈገግታ እንዲኖርዎት የተዘጋጁ ሁለገብ የጥርስ ሕክምናዎች።',
      learnMore: 'የሕክምናውን ዝርዝር ይመልከቱ',
      closeModal: 'ዝጋ',
      bookThisService: 'ይህን ሕክምና ይያዙ',

      items: [
        {
          id: 'implants',
          title: 'የጥርስ ተከላ እና ጥገና',
          shortDesc:
            'ለተግባር፣ ለምቾት እና ለተፈጥሮ ገጽታ የተዘጋጁ በጥንቃቄ የታቀዱ የተተከሉ ጥርሶችን እና የመልሶ ማቋቋም መፍትሄዎችን በመጠቀም የጠፉ ጥርሶችን ወደነበሩበት ይመልሱ።',
              fullDesc:
            'የጥርስ ተከላ የጠፉ ጥርሶችን ለመተካት ጠንካራ መሠረት ሊሰጥ ይችላል። ቡድናችን የአፍ ጤናዎን፣ የአጥንት ሁኔታዎን እና የግል ፍላጎትዎን ከገመገመ በኋላ ለአንድ ጥርስ፣ ለብሪጅ ወይም ለሙሉ የጥርስ ቅርጽ ተከላ ተስማሚ የሕክምና ዕቅድ ያዘጋጃል።',
          symptoms: [
            'አንድ ወይም ከዚያ በላይ ጥርሶች መጥፋት',
            'ምግብን በምቾት የማኘክ ችግር',
            'የማይመች ወይም የሚንቀሳቀስ ተነቃይ ጥርስ',
          ],
          treatments: [
            'አንድ ጥርስ ተከላ',
            'በተከላ የተደገፈ ብሪጅ',
            'የሙሉ አፍ የጥርስ ተከላ',
          ],
          iconName: 'Sparkles',
        },

        {
          id: 'orthodontics',
          title: 'የጥርስ ማስተካከያ ',
          shortDesc:
            'የጥርስ አቀማመጥን እና የንክሻ ሁኔታን በዘመናዊ ብሬስ ያስተካክሉ።',
          fullDesc:
            'የጥርስ ማስተካከያ ሕክምናችን የጥርስ መጨናነቅ፣ ክፍተት እና የንክሻ አለመመጣጠን ያሉ ችግሮችን ያማከለ ነው። እንደ የግል ፍላጎትዎ በተለመዱ ብሬሶች፣ በሴራሚክ ብሬሶች ወይም በClear Aligners ሕክምና ሊደረግ ይችላል።',
          symptoms: [
            'የተወዛወዙ ወይም የተጨናነቁ ጥርሶች',
            'በጥርሶች መካከል ያለ ክፍተት',
            'የንክሻ ወይም የመንጋጋ አቀማመጥ ችግር',
          ],
          treatments: [
            'ባህላዊ ብሬስ',
            'የሴራሚክ ብሬስ',
            'ክሊር አላይነር',
            'ሪቴነር እንክብካቤ',
          ],
          iconName: 'Smile',
        },

        {
          id: 'whitening-cosmetic',
          title: 'የጥርስ ውበት ሕክምና እና ጥርስ ማንጣት',
          shortDesc:
            'በባለሙያ ነጭ ማድረቂያ፣ በቬኒሽ እና በግል የተዘጋጁ የጥርስ ህክምናዎችን በመጠቀም የፈገግታዎን ገጽታ ያሻሽሉ።',
             fullDesc:
            'የውበት የጥርስ ሕክምና የጥርስን ጤና እና ተገቢ የጥርስ ተግባር በመጠበቅ የፈገግታን ገጽታ ለማሻሻል ያግዛል። እንደ ፍላጎትዎ የጥርስ ማንጣት፣ ቪኒር፣ ኮምፖዚት ማስተካከያ እና የዲጂታል ፈገግታ ዕቅድ ሊካተት ይችላል።',
          symptoms: [
            'የተቀየረ ወይም የተበከለ የጥርስ ቀለም',
            'የተሰበረ ወይም ያልተመጣጠነ ጥርስ',
            'ስለ ፈገግታዎ የውበት ስጋት',
          ],
          treatments: [
            'ሙያዊ የጥርስ ማንጣት',
            'የፖርሴሊን እና ኮምፖዚት ቪኒር',
            'የዲጂታል ፈገግታ ንድፍ',
            'የውበት የጥርስ ጥገና',
          ],
          iconName: 'Sparkles',
        },

        {
          id: 'root-canal',
          title: 'የጥርስ ሥር ሕክምና (Root Canal)',
          shortDesc:
            'በኢንፌክሽን ወይም በጥልቅ መበስበስ የተጎዳ ጥርስን በዘመናዊ የሕክምና ዘዴ ለመጠበቅ የሚረዳ ሕክምና።',
          fullDesc:
            'የጥርስ ሥር ሕክምና በጥርስ ውስጥ የሚከሰትን ኢንፌክሽን ወይም እብጠት ለማከም እና በተቻለ መጠን የተፈጥሮ ጥርስን ለመጠበቅ የሚደረግ ሕክምና ነው። ቡድናችን በዘመናዊ የኢንዶንቲክ ዘዴዎች ትክክለኛ እና ምቹ ሕክምና ለመስጠት ይሰራል።',
          symptoms: [
            'ቀጣይነት ያለው ወይም ከባድ የጥርስ ሕመም',
            'ለሞቃት ወይም ለቀዝቃዛ ነገር የሚሰጥ ስሜት',
            'በጥርስ አካባቢ እብጠት ወይም ህመም',
          ],
          treatments: [
            'የጥርስ ሥር ሕክምና',
            'ከሕክምናው በኋላ የጥርስ ጥገና',
            'በሚያስፈልግበት ጊዜ የጥርስ ካፕ',
          ],
          iconName: 'ShieldAlert',
        },

        {
          id: 'cleaning-scaling',
          title: 'የጥርስ ማጽዳት፣ እስኬሊንግ እና ፖሊቺንግ',
          shortDesc:
            'ፕላክ እና ታርታርን ለማስወገድ፣ የድድ ጤናን ለመደገፍ እና አፍዎን ንጹህና ፍሬሽ ለማድረግ የሚሰጥ ሙያዊ እንክብካቤ።',
          fullDesc:
            'ሙያዊ የጥርስ ማጽዳት በመደበኛ ብሩሽ ሙሉ በሙሉ ሊወገድ የማይችለውን ፕላክ፣ ታርታር እና የጥርስ ላይ የሚገኙ ቆሻሻዎችን ለማስወገድ ይረዳል። መደበኛ የጥርስ ምርመራ እና ማጽዳት የድድ ጤናን፣ የአፍ ጠረንን እና የረጅም ጊዜ የአፍ ንጽህናን ለመደገፍ ያግዛል።',
          symptoms: [
            'ጥርስ ሲቦረሽ ደም መውጣት',
            'ቀጣይነት ያለው የአፍ ጠረን',
            'በጥርስ ላይ የታርታር መከማቸት',
          ],
          treatments: [
            'ሙያዊ እእስኬሊንግ',
            'የጥርስ ፖሊሺንግ',
            'የድድ መከላከያ እንክብካቤ',
            'የአፍ ንጽህና ምክር',
          ],
          iconName: 'Activity',
        },

        {
          id: 'pediatric-dental',
          title: 'የሕፃናት የጥርስ ሕክምና',
          shortDesc:
            'ከልጅነት ጀምሮ ጤናማ ልምዶችን እና አዎንታዊ የጥርስ ሕክምና ልምድን ለመገንባት የተዘጋጀ ለሕፃናት ምቹ እንክብካቤ።',
          fullDesc:
            'የሕፃናት የጥርስ ሕክምናችን በመከላከል፣ በቅድመ ምርመራ እና ምቹ ሕክምና ላይ ያተኩራል። ልጆች ጤናማ የአፍ እንክብካቤ ልምዶችን እንዲያዳብሩ እና የጥርስ ሕክምናን በአዎንታዊ መንገድ እንዲያዩ እንረዳለን።',
          symptoms: [
            'የሕፃናት የጥርስ ሕመም',
            'የጥርስ መበስበስ የመጀመሪያ ምልክቶች',
            'የሚያድጉ ጥርሶች ወይም የአፍ ልምዶች ስጋት',
          ],
          treatments: [
            'የፍሎራይድ ሕክምና',
            'የጥርስ ሲላንትስ',
            'የሕፃናት ጥርስ መሙላት',
            'የመከላከያ የጥርስ እንክብካቤ',
          ],
          iconName: 'Baby',
        },
      ],
    },

    visionTest: {
      badge: 'የጥርስ ጤና ፈጣን ምርመራ',
      title: 'ፈገግታዎን ይወቁ። የ1-ደቂቃ የጥርስ ምርመራ ይውሰዱ።',
      subtitle:
        'ስለ ጥርስ ስሜት፣ የድድ ጤና እና የፈገግታ ፍላጎትዎ ጥቂት ቀላል ጥያቄዎችን ይመልሱ። ይህ ፈጣን ምርመራ የጥርስ ሐኪም ማማከር መቼ እንደሚያስፈልግዎት ለመገመት ሊረዳዎት ይችላል።',
      startBtn: 'የጥርስ ምርመራ ጀምር',
      restartBtn: 'እንደገና ምርመራ ያድርጉ',
      step1Title: 'ደረጃ 1፡ የጥርስ ስሜት',
      step1Desc:
        'ሞቃት፣ ቀዝቃዛ ወይም ጣፋጭ ምግብና መጠጥ ሲወስዱ ምቾት ማጣት ወይም የጥርስ ስሜት ይሰማዎታል?',
      step2Title: 'ደረጃ 2፡ የድድ ጤና',
      step2Desc:
        'ጥርስዎን ሲቦርሹ ወይም ሲያጸዱ ድድዎ ይደማል፣ ያሳምማል ወይም ያብጣል?',
      step3Title: 'ደረጃ 3፡ የፈገግታ ፍላጎትዎ',
      step3Desc:
        'በአፍ ጤናዎ ወይም በፈገግታዎ ላይ በተለይ ምን ማሻሻል ይፈልጋሉ?',
      resultTitle: 'የመጀመሪያ የጥርስ ምርመራ ውጤት',
      resultGood:
        'መልሶችዎ የአሁኑ የአፍ እንክብካቤ ልምድዎ በጥሩ አቅጣጫ ላይ እንዳለ ያሳያሉ። መደበኛ ብሩሽ፣ የጥርስ ክር እና የሙያዊ የጥርስ ምርመራን ይቀጥሉ።',
      resultCheckupNeeded:
        'መልሶችዎ የሙያዊ የጥርስ ምርመራ ሊጠቅምዎት እንደሚችል ያመለክታሉ። የጥርስ ፍላጎትዎን በትክክል ለመገምገም ከኬር ዴንት ቡድን ጋር ቀጠሮ ይያዙ።',
      consultDoctorBtn: 'የጥርስ ሕክምና ቀጠሮ ይያዙ',
    },

    doctors: {
      badge: 'የጥርስ ሕክምና ስፔሻሊስቶቻችን',
      title: 'ልምድ ያላቸው ባለሙያዎች። የግል እንክብካቤ።',
      subtitle:
        'የጥርስ ሕክምና ባለሙያዎቻችን የሕክምና ልምድን፣ ዘመናዊ ዘዴዎችን እና ታካሚን ያማከለ እንክብካቤን በማጣመር ይሰራሉ።',
      experienceYears: 'የልምድ ዓመታት',
      bookDocBtn: 'ቀጠሮ ይያዙ',

      items: [
        {
          id: 'doc-1',
          name: 'ዶ/ር አቤል ተስፋዬ, DDS',
          title: 'ከፍተኛ የጥርስ ሐኪም እና የጥርስ ተከላ ስፔሻሊስት',
          specialty: 'የጥርስ ተከላ እና የአፍ ቀዶ ሕክምና',
          qualifications: 'DDS (AAU), Fellowship in Dental Implantology',
          experience: '12+ ዓመታት',
          bio:
            'ዶ/ር አቤል በየጥርስ ተከላ እና በውስብስብ የአፍ ቀዶ ሕክምና ላይ ያተኩራሉ። አቀራረባቸው በጥንቃቄ ዕቅድ፣ ትክክለኛነት፣ የታካሚ ደህንነት እና ተፈጥሯዊ ገጽታ ባላቸው ውጤቶች ላይ ያተኮረ ነው።',
          image: '/src/assets/images/doctor_checking_patient_1786476779402.jpg',
        },

        {
          id: 'doc-2',
          name: 'ዶ/ር ህሊና ሙሉጌታ, DDS',
          title: 'የጥርስ ማስተካከያ እና የውበት ሕክምና ስፔሻሊስት',
          specialty: 'ብሬስ፣ Clear Aligners እና Veneers',
          qualifications: 'DDS, MSc Orthodontics & Facial Orthopedics',
          experience: '10+ ዓመታት',
          bio:
            'ዶ/ር ህሊና በጥርስ ማስተካከያ እና በውበት የጥርስ ሕክምና ላይ ያተኩራሉ። ታካሚዎች ጤናማ የጥርስ አቀማመጥ እና በራስ መተማመን ያለው ፈገግታ እንዲያገኙ የግል የሕክምና ዕቅድ ያዘጋጃሉ።',
          image:
            'https://images.unsplash.com/photo-1594824813566-78a933f2b602?auto=format&fit=crop&w=600&q=80',
        },

        {
          id: 'doc-3',
          name: 'ዶ/ር ያሬድ ወርቁ, DDS',
          title: 'የጥርስ ሥር እና የጥርስ ጥገና ስፔሻሊስት',
          specialty: 'የጥርስ ሥር ሕክምና እና የጥርስ ካፕ',
          qualifications: 'DDS, Post-Graduate Endodontics Specialist',
          experience: '9+ ዓመታት',
          bio:
            'ዶ/ር ያሬድ በዘመናዊ የጥርስ ሥር ሕክምና እና የጥርስ ጥገና ላይ ያተኩራሉ። በተፈጥሮ ጥርስን ለመጠበቅ፣ ትክክለኛ ሕክምና ለመስጠት እና የታካሚን ምቾት ለማረጋገጥ ይሰራሉ።',
          image:
            'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        },
      ],
    },

    testimonials: {
      badge: 'የታካሚዎች ልምድ',
      title: 'ፈገግታችን በራሱ ይናገራል',
      subtitle:
        'ታካሚዎች ኬር ዴንትን ለምን እንደሚመርጡ ከሙያዊ ሕክምና፣ ከግል እንክብካቤ እና ከምቹ የሕክምና ልምዳቸው ይወቁ።',

      items: [
        {
          id: 't-1',
          name: 'ቢንያም ግርማ',
          role: 'አርክቴክት',
          procedure: 'የጥርስ ተከላ እና ካፕ',
          comment:
            'በመጀመሪያ የጥርስ ተከላ ለማድረግ ትንሽ ፍርሃት ነበረኝ። ቡድኑ እያንዳንዱን ደረጃ በግልጽ አስረድቶኝ በሂደቱ ሁሉ ምቾት እንዲሰማኝ አደረገ። ውጤቱ የጥርስ ተግባርን እና በራስ መተማመንን መልሶልኛል።',
          rating: 5,
        },

        {
          id: 't-2',
          name: 'ሰላማዊት ከበደ',
          role: 'የንግድ አማካሪ',
          procedure: 'የጥርስ ማንጣት እና የውበት ሕክምና',
          comment:
            'ከምርመራ ጀምሮ እስከ ሕክምናው መጨረሻ ድረስ ሙከራዉ በጣም ፕሮፌሽናል ነበር። ቡድኑ የምፈልገውን በጥሩ ሁኔታ ሰምቶ የተሻለ እና በራስ መተማመኔን የጨመረልኝን ፈገግታ እንዳገኝ ረድተዉኛል።',
          rating: 5,
        },

        {
          id: 't-3',
          name: 'ቴዎድሮስ ካሳዬ',
          role: 'መምህር',
          procedure: 'የጥርስ ሥር ሕክምና',
          comment:
            'በከባድ የጥርስ ሕመም መጣሁ ቡድኑ በትዕግስት እና በጥንቃቄ አስተናገደኝ። ሕክምናውን በግልጽ አስረዱኝ እና ከሕክምናው በኋላ ስለ ጥርስ ጤናዬ የበለጠ እምነት ተሰማኝ።',
          rating: 5,
        },
      ],
    },

    contact: {
      badge: 'ፈገግታዎ እዚህ ይጀምራል',
      title: 'ወደ የተሻለ የጥርስ ጤና ቀጣዩን እርምጃ ይውሰዱ',
      subtitle:
        'መደበኛ ምርመራ፣ የጥርስ ችግር ሕክምና ወይም የፈገግታዎን ገጽታ ማሻሻል ከፈለጉ ቡድናችን ሊረዳዎት ዝግጁ ነው።',
      formTitle: 'የቀጠሮ ጥያቄ',
      fullName: 'ሙሉ ስም',
      phone: 'ስልክ ቁጥር',
      email: 'ኢሜይል (አማራጭ)',
      preferredDate: 'የሚመርጡት ቀን',
      preferredTime: 'የሚመርጡት ሰዓት',
      selectService: 'የጥርስ ሕክምና ይምረጡ',
      selectDoctor: 'ባለሙያ ይምረጡ (አማራጭ)',
      notes: 'የሚሰማዎትን ችግር ወይም የሕክምና ፍላጎትዎን ይግለጹ',
      submitBtn: 'ቀጠሮ ይጠይቁ',
      submittingBtn: 'ጥያቄዎ በመላክ ላይ...',
      successMessage:
        'እናመሰግናለን! የቀጠሮ ጥያቄዎ ኬር ዴንት Speciality Dental Clinic ደርሷል። ቡድናችን በ 091 058 5806 በመደወል ቀጠሮዎን ያረጋግጣል።',
      infoTitle: 'የማዕከሉ መረጃ',
      addressVal: 'አዲስ አበባ፣ ኢትዮጵያ',
      phoneVal: '091 058 5806',
      emailVal: 'Caredentdentalcenter@gmail.com',
      hoursVal: 'ከሰኞ - ቅዳሜ፡ 8:30 AM - 7:00 PM',
      emergencyVal:
        'ለአስቸኳይ የጥርስ ሕመም፣ ጉዳት ወይም ሌላ የጥርስ ድንገተኛ ሁኔታ ለእርዳታ በ 091 058 5806 ይደውሉ።',
    },

    faqs: {
      title: 'ተደጋጋሚ ጥያቄዎች',
      subtitle:
        'ስለ የጥርስ እንክብካቤ፣ ሕክምናዎች፣ ቀጠሮ እና ጤናማ ፈገግታን ስለመጠበቅ የሚጠየቁ ጥያቄዎች ግልጽ መልሶች።',

      items: [
        {
          question: 'ሙያዊ የጥርስ ማጽዳት በምን ያህል ጊዜ ማድረግ አለብኝ?',
          answer:
            'ብዙ ታካሚዎች በየስድስት ወሩ ሙያዊ የጥርስ ማጽዳት እና መደበኛ ምርመራ ማድረግ ይጠቀማሉ። ነገር ግን እንደ የአፍ ጤናዎ ሁኔታ የጥርስ ሐኪምዎ የተለየ የጊዜ ሰሌዳ ሊመክር ይችላል።',
        },

        {
          question: 'የጥርስ ተከላ ለምን ያህል ጊዜ ይቆያል?',
          answer:
            'የጥርስ ተከላ ለረጅም ጊዜ የጥርስ መተኪያ አማራጭ እንዲሆን የተዘጋጀ ነው። የሚቆይበት ጊዜ እንደ የአፍ ንጽህና፣ አጠቃላይ ጤና፣ የጥርስ ጥገና ጥራት እና መደበኛ የሕክምና እንክብካቤ ሊለያይ ይችላል።',
        },

        {
          question: 'ሙያዊ የጥርስ ማንጣት ደህንነቱ የተጠበቀ ነው?',
          answer:
            'ሙያዊ የጥርስ ማንጣት ተገቢ ምርመራ ከተደረገ እና ተገቢ ምርቶችና ዘዴዎች በትክክል ከተጠቀሙ ደህንነቱ የተጠበቀ የውበት ሕክምና ሊሆን ይችላል። የጥርስ ሐኪምዎ ለጥርስዎ እና ለድድዎ ተስማሚ መሆኑን ይገመግማል።',
        },

        {
          question: 'በኬር ዴንት እንዴት ቀጠሮ መያዝ እችላለሁ?',
          answer:
            'በድረ-ገጻችን ያለውን የቀጠሮ ቅጽ በመጠቀም ወይም ኬር ዴንትን በቀጥታ በ 091 058 5806 በመደወል ቀጠሮ መጠየቅ ይችላሉ። ቡድናችን ተገቢውን የሕክምና አገልግሎትና የቀጠሮ ጊዜ እንዲመርጡ ይረዳዎታል።',
        },
      ],
    },

    footer: {
      aboutText:
        'ኬር ዴንት ልዩየጥርስ ሕክምና ማዕከል በአዲስ አበባ ዘመናዊ እና ሁለገብ የጥርስ ሕክምናን በሙያዊ ብቃት፣ በታካሚ ምቾት እና በተሻለ ፈገግታ ላይ በማተኮር ያቀርባል።',
      quickLinks: 'ፈጣን ማያያዣዎች',
      servicesTitle: 'የጥርስ ሕክምናዎች',
      contactTitle: 'አድራሻ እና ግንኙነት',
      rights:
        '© 2026 ኬር ዴንት ልዩ የጥርስ ሕክምና ማዕከል። መብቱ በሕግ የተጠበቀ ነው።',
      emergencyNotice:
        'ስልክ፡ 091 058 5806 | ኢሜይል፡ Caredentdentalcenter@gmail.com',
      facebookUrl:
        'https://web.facebook.com/people/Caredent-Dental-Clinic/61586343257707/?_rdc=1&_rdr#',
      instagramUrl:
        'https://www.instagram.com/caredent.dentalclinic/',
    },
  },
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('app_language');
    return saved === 'am' || saved === 'en' ? saved : 'am';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('app_language', newLang);
  };

  const toggleLang = () => {
    setLang(lang === 'en' ? 'am' : 'en');
  };

  const value = {
    lang,
    setLang,
    toggleLang,
    t: translations[lang],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }

  return context;
};

export default LanguageContext;
