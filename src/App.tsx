import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowUpRight, Menu, X, Plus, Check, Phone, MapPin } from 'lucide-react';

// Typewriter Effect Component
const TypewriterText = ({
  text,
  delay = 0,
  speed = 40,
  className = ""
}: {
  text: string;
  delay?: number;
  speed?: number;
  className?: string;
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const startTimeout = setTimeout(() => {
      let currentIndex = 0;
      const intervalId = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          setIsDone(true);
          clearInterval(intervalId);
        }
      }, speed);
      return () => clearInterval(intervalId);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [text, delay, speed]);

  return (
    <span className={className}>
      {displayedText}
      {!isDone && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.5, ease: "easeInOut" }}
          className="inline-block ml-1 w-[3px] h-[0.85em] bg-[#1d70f5] align-middle rounded-full"
        />
      )}
    </span>
  );
};

// Image assets imported from generated assets
import heroDoctorBg from './assets/images/hero_doctor_bg_1785404296988.jpg';
import aboutDoctorConsult from './assets/images/about_doctor_consult_1785404313297.jpg';
import aboutScrubsTablet from './assets/images/about_scrubs_tablet_1785404329237.jpg';
import miniDoctorAvatar from './assets/images/mini_doctor_portrait_1785404343005.jpg';
import serviceEmergency from './assets/images/service_emergency_1785404559742.jpg';
import serviceMedicine from './assets/images/service_medicine_1785404572406.jpg';
import serviceWomen from './assets/images/service_women_1785404584376.jpg';
import serviceDiagnostic from './assets/images/service_diagnostic_1785404596535.jpg';
import whyChooseUsBanner from './assets/images/why_choose_us_banner_1785404773281.jpg';
import deptCardiology from './assets/images/dept_cardiology_1785404925531.jpg';
import deptNeurology from './assets/images/dept_neurology_1785404939288.jpg';
import deptRadiology from './assets/images/dept_radiology_1785404954124.jpg';
import deptOrthopedics from './assets/images/dept_orthopedics_1785404966468.jpg';
import avatarBrian from './assets/images/avatar_brian_1785405251417.jpg';
import avatarMelissa from './assets/images/avatar_melissa_1785405268195.jpg';
import avatarDaniel from './assets/images/avatar_daniel_1785405283815.jpg';
import avatarSophie from './assets/images/avatar_sophie_1785405300979.jpg';
import docDavidAnderson from './assets/images/doc_david_anderson_1785405453491.jpg';
import docCharlesMorgan from './assets/images/doc_charles_morgan_1785405466473.jpg';
import docMarkSullivan from './assets/images/doc_mark_sullivan_1785405477852.jpg';
import docStevenClark from './assets/images/doc_steven_clark_1785405489174.jpg';
import docKevinTurner from './assets/images/doc_kevin_turner_1785405506429.jpg';
import docAlexRivera from './assets/images/doc_alex_rivera_1785405517537.jpg';
import ctaDoctorBanner from './assets/images/cta_doctor_banner_1785405728131.jpg';

// Custom Hospic Logo Icon matching screenshot 1
const HospicLogoIcon = () => (
  <svg width="34" height="34" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M14 6C8.47715 6 4 10.4772 4 16C4 22.5 10.5 29 18 33.5C18.6 33.8 19.4 34 20 34C20.6 34 21.4 33.8 22 33.5C29.5 29 36 22.5 36 16C36 10.4772 31.5228 6 26 6C22.5 6 19.5 7.8 17.8 10.5C17.6 10.8 17.2 11 16.8 11H23.2C22.8 11 22.4 10.8 22.2 10.5C20.5 7.8 17.5 6 14 6Z"
      fill="white"
    />
  </svg>
);

// Framer Icon for bottom badge
const FramerIcon = () => (
  <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 0H12V6H6L0 0Z" fill="black" />
    <path d="M0 6H12V12H0L6 6H0Z" fill="black" />
    <path d="M0 12H6V18L0 12Z" fill="black" />
  </svg>
);

// Medical Cross Icon for badges
const MedicalCrossIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 1H10V6H15V10H10V15H6V10H1V6H6V1Z" fill="#1e293b" />
  </svg>
);

// Service Card Icons matching video design
const EmergencyIcon = () => (
  <div className="w-11 h-11 rounded-xl border border-slate-300/80 bg-white flex items-center justify-center p-2 text-slate-800 shadow-2xs">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="3" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <path d="M12 11v6" />
      <path d="M9 14h6" />
    </svg>
  </div>
);

const MedicineIcon = () => (
  <div className="w-11 h-11 rounded-xl border border-slate-300/80 bg-white flex items-center justify-center p-2 text-slate-800 shadow-2xs">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </svg>
  </div>
);

const WomenHealthIcon = () => (
  <div className="w-11 h-11 rounded-xl border border-slate-300/80 bg-white flex items-center justify-center p-2 text-slate-800 shadow-2xs">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  </div>
);

const DiagnosticIcon = () => (
  <div className="w-11 h-11 rounded-xl border border-slate-300/80 bg-white flex items-center justify-center p-2 text-slate-800 shadow-2xs">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M6 21h12" />
      <path d="M12 17v4" />
      <path d="M6 10h3l2-3 3 6 2-3h2" />
    </svg>
  </div>
);

// Department Icons
const HeartIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    <path d="M12 5v3" />
    <path d="M15 7h-6" />
  </svg>
);

const BrainIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 11 18Z" />
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 13 18Z" />
    <path d="M12 5v13" />
  </svg>
);

const RibsIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M9 7h6" />
    <path d="M8 11c2-1 6-1 8 0" />
    <path d="M8 14c2-1 6-1 8 0" />
    <path d="M8 17c2-1 6-1 8 0" />
  </svg>
);

const JointIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4l4 4" />
    <path d="M15 16l4 4" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 9V5" />
    <path d="M12 15v4" />
  </svg>
);

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [departmentsOpen, setDepartmentsOpen] = useState(false);
  const [activeDoctorId, setActiveDoctorId] = useState<number | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqData = [
    {
      question: "Do I need an appointment?",
      answer: "You can book an appointment online, call our reception, or visit the hospital in person."
    },
    {
      question: "Do you accept insurance?",
      answer: "Yes, we accept a wide variety of national and international health insurance plans. Please contact our billing desk to confirm your provider coverage."
    },
    {
      question: "How can I book an appointment?",
      answer: "Booking is simple! You can use our online form above, choose your preferred doctor and time slot, or call our 24/7 hotline directly."
    },
    {
      question: "Do you provide emergency care?",
      answer: "Our emergency department operates 24/7 with fully equipped trauma centers, rapid ambulance dispatch, and critical care specialists on call."
    },
    {
      question: "Can I choose my doctor?",
      answer: "Absolutely. You can select any specialist based on availability, department expertise, or your personal preference."
    },
    {
      question: "Do you offer health checkup packages?",
      answer: "We offer comprehensive preventive health packages for individuals and families, ranging from Basic to Premium full-body evaluations."
    }
  ];

  const doctorsData = [
    {
      id: 1,
      name: "David Anderson",
      title: "Chief Medical Officer",
      bio: "Board-certified cardiologist with over 15 years of experience providing exceptional patient-centered care.",
      phone: "+1 (212) 555-0189",
      address: "123 Healthcare Avenue New York",
      image: docDavidAnderson
    },
    {
      id: 2,
      name: "Charles Morgan",
      title: "Pediatric Specialist",
      bio: "Board-certified Pediatrician with over 10 years of experience providing comprehensive child wellness care.",
      phone: "+1 (212) 444-0189",
      address: "123 Healthcare Avenue New York",
      image: docCharlesMorgan
    },
    {
      id: 3,
      name: "Mark Sullivan",
      title: "Orthopedic Surgeon",
      bio: "Board-certified Orthopedic surgeon with over 16 years of experience providing advanced joint treatment.",
      phone: "+1 (212) 222-0189",
      address: "123 Healthcare Avenue New York",
      image: docMarkSullivan
    },
    {
      id: 4,
      name: "Steven Clark",
      title: "Chief Medical Officer",
      bio: "Board-certified Specialist with over 18 years of experience providing internal medicine & diagnostic precision.",
      phone: "+1 (212) 888-0189",
      address: "123 Healthcare Avenue New York",
      image: docStevenClark
    },
    {
      id: 5,
      name: "Kevin Turner",
      title: "Pediatric Specialist",
      bio: "Board-certified Pediatric specialist with over 12 years of experience in early growth & wellness care.",
      phone: "+1 (212) 777-0189",
      address: "123 Healthcare Avenue New York",
      image: docKevinTurner
    },
    {
      id: 6,
      name: "Alex Rivera",
      title: "Orthopedic Specialist",
      bio: "Board-certified Specialist with over 14 years of experience in sports medicine & physical rehabilitation.",
      phone: "+1 (212) 333-0189",
      address: "123 Healthcare Avenue New York",
      image: docAlexRivera
    }
  ];

  return (
    <div className="min-h-screen bg-[#0d1520] font-['Plus_Jakarta_Sans',sans-serif] selection:bg-blue-500 selection:text-white relative">
      {/* ========================================================================= */}
      {/* SECTION 1: HERO SECTION                                                   */}
      {/* ========================================================================= */}
      <section className="relative min-h-[92vh] w-full flex flex-col justify-between overflow-hidden bg-[#0d1520]">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroDoctorBg}
            alt="Doctor assisting senior patient"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center lg:object-[85%_30%]"
          />
          {/* Deep Dark Slate Left Gradient Mask */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d1624] via-[#0d1624]/90 via-45% to-[#0d1624]/20 lg:to-[#0d1624]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1624] via-transparent to-[#0d1624]/40 opacity-70" />
        </div>

        {/* 1.1 NAVBAR */}
        <header className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-6 pb-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2.5 cursor-pointer">
              <HospicLogoIcon />
              <span className="text-white text-2xl font-bold tracking-tight">Hospic</span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              <a href="#home" className="text-white font-semibold transition-colors">
                Home
              </a>
              <a href="#about" className="text-slate-300 hover:text-white transition-colors">
                About
              </a>
              
              {/* Departments Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setDepartmentsOpen(!departmentsOpen)}
                  className="text-slate-300 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                >
                  Departments
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${departmentsOpen ? 'rotate-180' : ''}`} />
                </button>

                {departmentsOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-[#162235] border border-white/10 rounded-xl shadow-2xl py-2 z-50 text-slate-200">
                    <a href="#cardiology" className="block px-4 py-2 hover:bg-white/10 text-sm">Cardiology</a>
                    <a href="#neurology" className="block px-4 py-2 hover:bg-white/10 text-sm">Neurology</a>
                    <a href="#pediatrics" className="block px-4 py-2 hover:bg-white/10 text-sm">Pediatrics</a>
                    <a href="#orthopedics" className="block px-4 py-2 hover:bg-white/10 text-sm">Orthopedics</a>
                  </div>
                )}
              </div>

              <a href="#pricing" className="text-slate-300 hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#blog" className="text-slate-300 hover:text-white transition-colors">
                Blog
              </a>
            </nav>

            {/* Find Doctors Action Button */}
            <div className="hidden md:flex items-center">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#1d70f5] hover:bg-[#155bd6] text-white font-medium pl-6 pr-2 py-2.5 rounded-full flex items-center gap-3 transition-colors shadow-lg shadow-blue-600/20 cursor-pointer group"
              >
                <span className="text-sm font-medium">Find Doctors</span>
                <div className="w-7 h-7 rounded-full bg-white text-[#1d70f5] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </motion.button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="md:hidden mt-4 bg-[#141e2e]/95 backdrop-blur-lg border border-white/10 rounded-2xl p-5 flex flex-col gap-4 text-white z-50 shadow-2xl"
              >
                <a href="#home" className="text-lg font-semibold" onClick={() => setMobileMenuOpen(false)}>Home</a>
                <a href="#about" className="text-slate-300" onClick={() => setMobileMenuOpen(false)}>About</a>
                <a href="#departments" className="text-slate-300" onClick={() => setMobileMenuOpen(false)}>Departments</a>
                <a href="#pricing" className="text-slate-300" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
                <a href="#blog" className="text-slate-300" onClick={() => setMobileMenuOpen(false)}>Blog</a>
                <button className="bg-[#1d70f5] text-white font-medium py-3 rounded-full flex items-center justify-center gap-2 mt-2 cursor-pointer">
                  <span>Find Doctors</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* 1.2 HERO MAIN CONTENT AREA */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-24 lg:pt-20 lg:pb-32 my-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            {/* Rating Widget */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 20 }}
              className="flex items-center gap-3 mb-6"
            >
              {/* Overlapping Avatars */}
              <div className="flex -space-x-2.5">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
                  alt="Client avatar 1"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full border-2 border-[#101927] object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
                  alt="Client avatar 2"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full border-2 border-[#101927] object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
                  alt="Client avatar 3"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full border-2 border-[#101927] object-cover"
                />
              </div>

              {/* Rating Text */}
              <div className="flex flex-col">
                <span className="text-white font-bold text-sm leading-tight flex items-center gap-1.5">
                  <span>4.9/5 Rating</span>
                  <motion.span
                    animate={{ scale: [1, 1.25, 1] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                    className="w-2 h-2 rounded-full bg-emerald-400 inline-block shadow-sm shadow-emerald-400/50"
                  />
                </span>
                <span className="text-slate-300 text-xs font-normal">2k Client in the World</span>
              </div>
            </motion.div>

            {/* Main Headline with Typewriter */}
            <h1 className="text-5xl sm:text-6xl lg:text-[4.75rem] font-bold text-white tracking-tight leading-[1.06] mb-6">
              <TypewriterText text="Exceptional care" speed={45} /> <br />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                Better health
              </motion.span>
            </h1>

            {/* Sub-description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-lg mb-9 font-normal"
            >
              Experience trusted healthcare delivered by skilled physicians, advanced diagnostic technology.
            </motion.p>

            {/* Book An Appointment Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 300, damping: 20 }}
            >
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  const appointmentEl = document.getElementById('appointment');
                  if (appointmentEl) appointmentEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#1d70f5] hover:bg-[#155bd6] text-white font-medium pl-7 pr-2.5 py-3 rounded-full inline-flex items-center gap-4 transition-colors shadow-xl shadow-blue-600/25 cursor-pointer group text-base"
              >
                <span className="font-semibold">Book An Appointment</span>
                <div className="w-8 h-8 rounded-full bg-white text-[#1d70f5] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                </div>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* 1.3 HERO FLOATING APPOINTMENT CARD (Bottom Right Overlay with Gentle Floating Motion) */}
        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 250, damping: 20 }}
          className="absolute bottom-6 right-6 lg:bottom-12 lg:right-12 z-20 hidden sm:block"
        >
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            whileHover={{ scale: 1.03 }}
            className="bg-white/15 backdrop-blur-md border border-white/20 p-3.5 rounded-2xl flex items-center gap-4 shadow-2xl text-white max-w-xs cursor-pointer"
          >
            <img
              src={miniDoctorAvatar}
              alt="Doctor portrait"
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-xl object-cover border border-white/20 shadow-md"
            />
            <div className="flex flex-col gap-1.5">
              <span className="font-semibold text-sm text-white leading-tight">Book Appointment</span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const appointmentEl = document.getElementById('appointment');
                  if (appointmentEl) appointmentEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white hover:bg-slate-100 text-[#1d70f5] text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-colors self-start shadow-sm cursor-pointer"
              >
                <span>Book Now</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: ABOUT SECTION                                                  */}
      {/* ========================================================================= */}
      <section id="about" className="bg-[#f6f7f9] text-slate-900 py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Top Header Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16 lg:mb-20"
          >
            {/* Top Left Badge */}
            <div className="lg:col-span-3">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-1.5 rounded-md text-xs font-medium text-slate-800 shadow-xs cursor-default"
              >
                <MedicalCrossIcon />
                <span>About Us</span>
              </motion.div>
            </div>

            {/* Top Right Main Headline & Button */}
            <div className="lg:col-span-9 flex flex-col items-start">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#121a24] leading-[1.22] tracking-tight max-w-3xl">
                We are committed to delivering exceptional medical care through skilled professionals, modern facilities.
              </h2>

              {/* About Us Button */}
              <div className="mt-8">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#e9ecef] hover:bg-[#dee2e6] text-[#121a24] font-medium pl-6 pr-2 py-2 rounded-full inline-flex items-center gap-3.5 transition-colors text-sm border border-slate-300/60 cursor-pointer group"
                >
                  <span className="font-semibold text-slate-800">About Us</span>
                  <div className="w-7 h-7 rounded-full bg-[#1d70f5] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Main Grid: 2 Portrait Images + Right Side Stats */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Image 1: Doctor Consultation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="md:col-span-4 rounded-3xl overflow-hidden shadow-sm aspect-[4/5] min-h-[380px] sm:min-h-[440px] relative group bg-slate-200 transition-all duration-300 cursor-pointer"
            >
              <img
                src={aboutDoctorConsult}
                alt="Doctor talking to patient with tablet"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>

            {/* Image 2: Scrubs & Tablet */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="md:col-span-4 rounded-3xl overflow-hidden shadow-sm aspect-[4/5] min-h-[380px] sm:min-h-[440px] relative group bg-slate-200 transition-all duration-300 cursor-pointer"
            >
              <img
                src={aboutScrubsTablet}
                alt="Doctor in scrubs showing tablet to patient"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>

            {/* Stats Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="md:col-span-4 flex flex-col justify-center pl-0 md:pl-4 py-4"
            >
              {/* Stat 1 */}
              <motion.div
                whileInView={{ scale: [0.85, 1.05, 1] }}
                transition={{ duration: 0.5 }}
                className="py-4"
              >
                <div className="text-5xl lg:text-6xl font-extrabold text-[#121a24] tracking-tight flex items-baseline gap-1">
                  <span>200</span>
                  <span className="text-[#1d70f5] font-bold">+</span>
                </div>
                <p className="text-slate-500 font-medium text-sm sm:text-base mt-2">
                  Experienced Doctors
                </p>
              </motion.div>

              {/* Divider Line */}
              <div className="w-full h-[1px] bg-slate-300/70 my-4 lg:my-6" />

              {/* Stat 2 */}
              <motion.div
                whileInView={{ scale: [0.85, 1.05, 1] }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="py-4"
              >
                <div className="text-5xl lg:text-6xl font-extrabold text-[#121a24] tracking-tight flex items-baseline gap-1">
                  <span>98</span>
                  <span className="text-[#1d70f5] font-bold">%</span>
                </div>
                <p className="text-slate-500 font-medium text-sm sm:text-base mt-2">
                  Patient Satisfaction
                </p>
              </motion.div>

              {/* Divider Line */}
              <div className="w-full h-[1px] bg-slate-300/70 my-4 lg:my-6" />

              {/* Stat 3 */}
              <motion.div
                whileInView={{ scale: [0.85, 1.05, 1] }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="py-4"
              >
                <div className="text-5xl lg:text-6xl font-extrabold text-[#121a24] tracking-tight">
                  24/7
                </div>
                <p className="text-slate-500 font-medium text-sm sm:text-base mt-2">
                  Emergency Care
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION: DEPARTMENTS SECTION                                              */}
      {/* ========================================================================= */}
      <section id="departments" className="bg-white text-slate-900 py-20 lg:py-28 px-6 lg:px-12 relative border-t border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Top Header Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 lg:mb-20"
          >
            <div>
              {/* Badge */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-1.5 rounded-md text-xs font-medium text-slate-800 shadow-2xs mb-5 cursor-default"
              >
                <MedicalCrossIcon />
                <span>Departments</span>
              </motion.div>
              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#121a24] leading-[1.18] tracking-tight max-w-2xl">
                Specialized departments <br className="hidden sm:inline" />
                for complete healthcare
              </h2>
            </div>

            {/* More Departments Action Button */}
            <div>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#e9ecef] hover:bg-[#dee2e6] text-[#121a24] font-medium pl-6 pr-2 py-2 rounded-full inline-flex items-center gap-3.5 transition-colors text-sm border border-slate-300/60 cursor-pointer group"
              >
                <span className="font-semibold text-slate-800">More Departments</span>
                <div className="w-7 h-7 rounded-full bg-[#1d70f5] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </motion.button>
            </div>
          </motion.div>

          {/* 4 Cards Grid (Row 1: Cardiology & Neurology; Row 2: Radiology & Orthopedics) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6">
            {/* 1. Cardiology Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-[22px] overflow-hidden aspect-square shadow-2xs bg-slate-100 cursor-pointer"
            >
              <img
                src={deptCardiology}
                alt="Doctor listening to patient heart"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>

            {/* 1. Cardiology Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-[#f4f6f8] rounded-[22px] p-7 flex flex-col justify-between border border-slate-200/50 min-h-[260px] cursor-pointer shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="space-y-4">
                <HeartIcon />
                <h3 className="text-xl font-bold text-[#121a24] tracking-tight pt-1">
                  Cardiology
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Expert diagnosis & treatment for heart and cardiovascular.
                </p>
              </div>
              <a href="#cardiology" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#121a24] hover:text-[#1d70f5] transition-colors pt-4 group">
                <span>View Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* 2. Neurology Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-[22px] overflow-hidden aspect-square shadow-2xs bg-slate-100 cursor-pointer"
            >
              <img
                src={deptNeurology}
                alt="Neurologist inspecting brain MRI scan"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>

            {/* 2. Neurology Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-[#f4f6f8] rounded-[22px] p-7 flex flex-col justify-between border border-slate-200/50 min-h-[260px] cursor-pointer shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="space-y-4">
                <BrainIcon />
                <h3 className="text-xl font-bold text-[#121a24] tracking-tight pt-1">
                  Neurology
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Our Neurology Department provides expert.
                </p>
              </div>
              <a href="#neurology" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#121a24] hover:text-[#1d70f5] transition-colors pt-4 group">
                <span>View Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* 3. Radiology Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-[22px] overflow-hidden aspect-square shadow-2xs bg-slate-100 cursor-pointer"
            >
              <img
                src={deptRadiology}
                alt="Patient undergoing MRI scanner procedure"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>

            {/* 3. Radiology Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-[#f4f6f8] rounded-[22px] p-7 flex flex-col justify-between border border-slate-200/50 min-h-[260px] cursor-pointer shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="space-y-4">
                <RibsIcon />
                <h3 className="text-xl font-bold text-[#121a24] tracking-tight pt-1">
                  Radiology
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Advanced diagnostic imaging services, including X-ray.
                </p>
              </div>
              <a href="#radiology" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#121a24] hover:text-[#1d70f5] transition-colors pt-4 group">
                <span>View Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* 4. Orthopedics Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-[22px] overflow-hidden aspect-square shadow-2xs bg-slate-100 cursor-pointer"
            >
              <img
                src={deptOrthopedics}
                alt="Orthopedic doctor examining knee joint"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>

            {/* 4. Orthopedics Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-[#f4f6f8] rounded-[22px] p-7 flex flex-col justify-between border border-slate-200/50 min-h-[260px] cursor-pointer shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="space-y-4">
                <JointIcon />
                <h3 className="text-xl font-bold text-[#121a24] tracking-tight pt-1">
                  Orthopedics
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Expert care for bones, joints, muscles, and sport.
                </p>
              </div>
              <a href="#orthopedics" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#121a24] hover:text-[#1d70f5] transition-colors pt-4 group">
                <span>View Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: SERVICES SECTION (STICKY LEFT + FOLDING CARDS RIGHT)           */}
      {/* ========================================================================= */}
      <section id="services" className="bg-[#f6f7f9] text-slate-900 py-16 lg:py-24 px-6 lg:px-12 relative border-t border-slate-200/50 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* 3.1 STATIC / STICKY LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-[42%] lg:sticky lg:top-28 h-fit space-y-7"
          >
            {/* Top Left Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-1.5 rounded-md text-xs font-medium text-slate-800 shadow-2xs cursor-default"
            >
              <MedicalCrossIcon />
              <span>Our Services</span>
            </motion.div>

            {/* Main Section Headline */}
            <h2 className="text-4xl sm:text-5xl lg:text-[2.85rem] font-bold text-[#121a24] leading-[1.14] tracking-tight">
              Excellence in every <br className="hidden sm:inline" />
              medical service
            </h2>

            {/* Action Button */}
            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const appointmentEl = document.getElementById('appointment');
                  if (appointmentEl) appointmentEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#e9ecef] hover:bg-[#dee2e6] text-[#121a24] font-medium pl-6 pr-2 py-2 rounded-full inline-flex items-center gap-3.5 transition-colors text-sm border border-slate-300/60 cursor-pointer group"
              >
                <span className="font-semibold text-slate-800">Book An Appointment</span>
                <div className="w-7 h-7 rounded-full bg-[#1d70f5] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </motion.button>
            </div>
          </motion.div>

          {/* 3.2 FOLDING CARDS RIGHT COLUMN */}
          <div className="w-full lg:w-[58%] flex flex-col gap-6 lg:gap-8 pb-12">
            {/* Card 1: Emergency care */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="sticky top-24 sm:top-28 bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 cursor-pointer"
            >
              <div className="flex-1 space-y-3">
                <EmergencyIcon />
                <h3 className="text-2xl font-bold text-[#121a24] tracking-tight pt-1">
                  Emergency care
                </h3>
                <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                  Receive immediate medical attention 24/7 from our experienced emergency.
                </p>
              </div>
              <div className="w-full sm:w-[48%] aspect-[4/3] rounded-[18px] overflow-hidden bg-slate-100 flex-shrink-0">
                <img
                  src={serviceEmergency}
                  alt="Emergency care team"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Card 2: General medicine */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="sticky top-28 sm:top-32 bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 cursor-pointer"
            >
              <div className="flex-1 space-y-3">
                <MedicineIcon />
                <h3 className="text-2xl font-bold text-[#121a24] tracking-tight pt-1">
                  General medicine
                </h3>
                <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                  Comprehensive diagnosis, treatment, and preventive care for common.
                </p>
              </div>
              <div className="w-full sm:w-[48%] aspect-[4/3] rounded-[18px] overflow-hidden bg-slate-100 flex-shrink-0">
                <img
                  src={serviceMedicine}
                  alt="General medicine care"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Card 3: Women's health */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="sticky top-32 sm:top-36 bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 cursor-pointer"
            >
              <div className="flex-1 space-y-3">
                <WomenHealthIcon />
                <h3 className="text-2xl font-bold text-[#121a24] tracking-tight pt-1">
                  Women's health
                </h3>
                <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                  Comprehensive gynecology, maternity, reproductive, and preventive.
                </p>
              </div>
              <div className="w-full sm:w-[48%] aspect-[4/3] rounded-[18px] overflow-hidden bg-slate-100 flex-shrink-0">
                <img
                  src={serviceWomen}
                  alt="Women's health specialist team"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Card 4: Diagnostic imaging */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="sticky top-36 sm:top-40 bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 cursor-pointer"
            >
              <div className="flex-1 space-y-3">
                <DiagnosticIcon />
                <h3 className="text-2xl font-bold text-[#121a24] tracking-tight pt-1">
                  Diagnostic imaging
                </h3>
                <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                  Advanced imaging services, including X-rays, ultrasound, CT scans.
                </p>
              </div>
              <div className="w-full sm:w-[48%] aspect-[4/3] rounded-[18px] overflow-hidden bg-slate-100 flex-shrink-0">
                <img
                  src={serviceDiagnostic}
                  alt="Diagnostic imaging radiology"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: WHY CHOOSE US SECTION                                          */}
      {/* ========================================================================= */}
      <section id="why-choose-us" className="bg-[#f6f7f9] text-slate-900 py-16 lg:py-24 px-6 lg:px-12 relative border-t border-slate-200/50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center mb-12 lg:mb-16 space-y-4"
          >
            {/* Centered Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-1.5 rounded-md text-xs font-medium text-slate-800 shadow-2xs cursor-default"
            >
              <MedicalCrossIcon />
              <span>Why Choose Us</span>
            </motion.div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#121a24] leading-[1.18] tracking-tight max-w-2xl">
              Excellence in every <br />
              medical service
            </h2>
          </motion.div>

          {/* 2x2 Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-12 lg:mb-16">
            {/* Card 1: Experienced specialists */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="bg-white border border-slate-200/90 rounded-[22px] p-7 sm:p-8 flex items-start justify-between gap-6 hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="flex-1 pr-2">
                <h3 className="text-xl font-bold text-[#121a24] tracking-tight mb-2.5">
                  Experienced specialists
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Receive expert care from highly qualified doctors and healthcare.
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.15, rotate: 6 }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#f4f7fc] border border-blue-200/80 flex items-center justify-center text-[#1d70f5] group-hover:bg-[#1d70f5] group-hover:border-[#1d70f5] group-hover:text-white transition-colors flex-shrink-0"
              >
                <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="3" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                  <path d="M12 11v6" />
                  <path d="M9 14h6" />
                </svg>
              </motion.div>
            </motion.div>

            {/* Card 2: Advanced technology */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="bg-white border border-slate-200/90 rounded-[22px] p-7 sm:p-8 flex items-start justify-between gap-6 hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="flex-1 pr-2">
                <h3 className="text-xl font-bold text-[#121a24] tracking-tight mb-2.5">
                  Advanced technology
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Our hospital features modern diagnostic equipment and innovative.
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.15, rotate: -6 }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#f4f7fc] border border-blue-200/80 flex items-center justify-center text-[#1d70f5] group-hover:bg-[#1d70f5] group-hover:border-[#1d70f5] group-hover:text-white transition-colors flex-shrink-0"
              >
                <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 3h6v4H9z" />
                  <rect x="6" y="7" width="12" height="14" rx="3" />
                  <path d="M12 11v6" />
                </svg>
              </motion.div>
            </motion.div>

            {/* Card 3: Trusted healthcare */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="bg-white border border-slate-200/90 rounded-[22px] p-7 sm:p-8 flex items-start justify-between gap-6 hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="flex-1 pr-2">
                <h3 className="text-xl font-bold text-[#121a24] tracking-tight mb-2.5">
                  Trusted healthcare
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Thousands of patients rely on us for quality medical services.
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.15, rotate: 6 }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#f4f7fc] border border-blue-200/80 flex items-center justify-center text-[#1d70f5] group-hover:bg-[#1d70f5] group-hover:border-[#1d70f5] group-hover:text-white transition-colors flex-shrink-0"
              >
                <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 15c6.667-6 13.333-6 20 0" />
                  <path d="M2 9c6.667 6 13.333 6 20 0" />
                  <path d="M12 4v16" />
                  <path d="M6 7v10" />
                  <path d="M18 7v10" />
                </svg>
              </motion.div>
            </motion.div>

            {/* Card 4: 24/7 emergency care */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="bg-white border border-slate-200/90 rounded-[22px] p-7 sm:p-8 flex items-start justify-between gap-6 hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="flex-1 pr-2">
                <h3 className="text-xl font-bold text-[#121a24] tracking-tight mb-2.5">
                  24/7 emergency care
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Emergency medical services are available around the clock with rapid.
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.15, rotate: -6 }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#f4f7fc] border border-blue-200/80 flex items-center justify-center text-[#1d70f5] group-hover:bg-[#1d70f5] group-hover:border-[#1d70f5] group-hover:text-white transition-colors flex-shrink-0"
              >
                <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="6" width="18" height="12" rx="2" />
                  <path d="M19 13h4l-2-4h-2" />
                  <circle cx="6" cy="18" r="2" />
                  <circle cx="15" cy="18" r="2" />
                  <path d="M10 9v4" />
                  <path d="M8 11h4" />
                </svg>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Wide Image Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto rounded-[24px] overflow-hidden shadow-sm bg-slate-200 border border-slate-200/80 aspect-[16/8] sm:aspect-[21/9] lg:aspect-[2.4/1]"
          >
            <img
              src={whyChooseUsBanner}
              alt="Doctor assisting elderly patient in wheelchair"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION: OUR DOCTORS SECTION (WITH INTERACTIVE PLUS/CLOSE CARDS)          */}
      {/* ========================================================================= */}
      <section id="doctors" className="bg-white text-slate-900 py-20 lg:py-28 px-6 lg:px-12 relative border-t border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center mb-14 lg:mb-16 space-y-4"
          >
            {/* Centered Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-1.5 rounded-md text-xs font-medium text-slate-800 shadow-2xs cursor-default"
            >
              <MedicalCrossIcon />
              <span>Our Doctors</span>
            </motion.div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#121a24] leading-[1.18] tracking-tight max-w-2xl">
              Meet our experienced <br />
              doctors for care
            </h2>
          </motion.div>

          {/* 3-Column Doctors Grid (6 Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {doctorsData.map((doc, index) => {
              const isActive = activeDoctorId === doc.id;
              return (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="relative rounded-[22px] overflow-hidden aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] shadow-sm bg-slate-100 border border-slate-200/60 group transition-all"
                >
                  {/* Photo view (Card Front) */}
                  <div className={`absolute inset-0 transition-opacity duration-300 ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                    <img
                      src={doc.image}
                      alt={doc.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Dark gradient overlay at bottom */}
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 sm:p-7 flex flex-col justify-end">
                      <h3 className="text-xl font-bold text-white tracking-tight leading-tight">
                        {doc.name}
                      </h3>
                      <p className="text-xs font-medium text-slate-300 mt-1">
                        {doc.title}
                      </p>
                    </div>

                    {/* Top Right Plus Button */}
                    <motion.button
                      whileHover={{ scale: 1.25, rotate: 90 }}
                      whileTap={{ scale: 0.85 }}
                      onClick={() => setActiveDoctorId(doc.id)}
                      aria-label={`View details for ${doc.name}`}
                      className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 text-white border border-white/30 flex items-center justify-center transition-colors cursor-pointer z-10 shadow-sm"
                    >
                      <Plus className="w-5 h-5 text-white stroke-[2.2]" />
                    </motion.button>
                  </div>

                  {/* Info Overlay View (Card Back) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 15 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="absolute inset-0 bg-white rounded-[22px] p-6 sm:p-7 border border-slate-200/90 shadow-2xl flex flex-col justify-between z-20"
                      >
                        {/* Top Right Close Button (Blue Circle with X) */}
                        <motion.button
                          whileHover={{ scale: 1.2, rotate: -90 }}
                          whileTap={{ scale: 0.85 }}
                          onClick={() => setActiveDoctorId(null)}
                          aria-label="Close details"
                          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#1d70f5] hover:bg-blue-600 text-white shadow-md flex items-center justify-center transition-colors cursor-pointer z-30"
                        >
                          <X className="w-5 h-5 text-white stroke-[2.2]" />
                        </motion.button>

                        {/* Info Content */}
                        <div className="space-y-4 pt-2">
                          <div>
                            <h3 className="text-xl font-bold text-[#121a24] tracking-tight leading-tight">
                              {doc.name}
                            </h3>
                            <p className="text-xs font-semibold text-slate-500 mt-1">
                              {doc.title}
                            </p>
                          </div>

                          <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
                            {doc.bio}
                          </p>

                          <div className="space-y-2.5 pt-1">
                            <div className="flex items-center gap-3 text-xs font-medium text-slate-700">
                              <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                              <span>{doc.phone}</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs font-medium text-slate-700">
                              <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                              <span>{doc.address}</span>
                            </div>
                          </div>
                        </div>

                        {/* Action Button: Book An Appointment */}
                        <div className="pt-4">
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                              setActiveDoctorId(null);
                              const appointmentEl = document.getElementById('appointment');
                              if (appointmentEl) appointmentEl.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="w-full bg-[#1d70f5] hover:bg-blue-600 text-white font-semibold pl-5 pr-1.5 py-1.5 rounded-full flex items-center justify-between text-xs transition-colors shadow-sm cursor-pointer group"
                          >
                            <span className="font-semibold">Book An Appointment</span>
                            <div className="w-7 h-7 rounded-full bg-white text-[#1d70f5] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                            </div>
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION: TESTIMONIALS SECTION (2 ROWS, AUTOPLAY INFINITE VIDEO CARDS)     */}
      {/* ========================================================================= */}
      <section id="testimonials" className="bg-white text-slate-900 py-20 lg:py-28 px-6 lg:px-12 relative border-t border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-start mb-14 lg:mb-16 space-y-4"
          >
            {/* Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-1.5 rounded-md text-xs font-medium text-slate-800 shadow-2xs cursor-default"
            >
              <MedicalCrossIcon />
              <span>Testimonials</span>
            </motion.div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#121a24] leading-[1.18] tracking-tight max-w-2xl">
              Trusted healthcare, <br />
              trusted voices
            </h2>
          </motion.div>

          {/* Testimonial Grid (3 Columns x 2 Rows) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
            {/* ------------------ ROW 1 ------------------ */}
            {/* Row 1 - Card 1 (Left): Brian Foster Quote */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="bg-[#f4f6f8] rounded-[22px] p-7 sm:p-8 border border-slate-200/50 flex flex-col justify-between shadow-2xs min-h-[300px] cursor-pointer"
            >
              <p className="text-slate-700 text-sm leading-relaxed tracking-normal font-normal">
                &ldquo; The nurses were compassionate, attentive, and always available whenever I needed assistance. The hospital's modern facilities, efficient service. &rdquo;
              </p>

              <div className="flex items-center gap-3.5 pt-6 mt-auto">
                <img
                  src={avatarBrian}
                  alt="Brian Foster"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-slate-300/60"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#121a24] leading-tight">
                    Brian Foster
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    San Francisco, CA
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Row 1 - Card 2 (Center): Melissa Grant Quote */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="bg-[#f4f6f8] rounded-[22px] p-7 sm:p-8 border border-slate-200/50 flex flex-col justify-between shadow-2xs min-h-[300px] cursor-pointer"
            >
              <p className="text-slate-700 text-sm leading-relaxed tracking-normal font-normal">
                &ldquo; The nurses were compassionate, attentive, and always available whenever I needed assistance. The hospital's modern facilities, efficient service. &rdquo;
              </p>

              <div className="flex items-center gap-3.5 pt-6 mt-auto">
                <img
                  src={avatarMelissa}
                  alt="Melissa Grant"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-slate-300/60"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#121a24] leading-tight">
                    Melissa Grant
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Austin, TX
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Row 1 - Card 3 (Right): VIDEO CONTAINER (Autoplay, Loop, Muted, No Play Button) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-[22px] overflow-hidden border border-slate-200/60 bg-slate-100 relative min-h-[300px] h-full shadow-2xs select-none pointer-events-none"
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                className="w-full h-full object-cover pointer-events-none rounded-[22px]"
                poster={deptNeurology}
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-doctor-explaining-something-to-his-patient-42774-large.mp4" type="video/mp4" />
              </video>
            </motion.div>

            {/* ------------------ ROW 2 ------------------ */}
            {/* Row 2 - Card 1 (Left): VIDEO CONTAINER (Autoplay, Loop, Muted, No Play Button) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-[22px] overflow-hidden border border-slate-200/60 bg-slate-100 relative min-h-[300px] h-full shadow-2xs select-none pointer-events-none"
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                className="w-full h-full object-cover pointer-events-none rounded-[22px]"
                poster={whyChooseUsBanner}
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-physiotherapist-helping-a-patient-do-exercises-42767-large.mp4" type="video/mp4" />
              </video>
            </motion.div>

            {/* Row 2 - Card 2 (Center): Daniel Reyes Quote */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="bg-[#f4f6f8] rounded-[22px] p-7 sm:p-8 border border-slate-200/50 flex flex-col justify-between shadow-2xs min-h-[300px] cursor-pointer"
            >
              <p className="text-slate-700 text-sm leading-relaxed tracking-normal font-normal">
                &ldquo; The nurses were compassionate, attentive, and always available whenever I needed assistance. The hospital's modern facilities, efficient service. &rdquo;
              </p>

              <div className="flex items-center gap-3.5 pt-6 mt-auto">
                <img
                  src={avatarDaniel}
                  alt="Daniel Reyes"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-slate-300/60"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#121a24] leading-tight">
                    Daniel Reyes
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Chicago, IL
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Row 2 - Card 3 (Right): Sophie Tran Quote */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="bg-[#f4f6f8] rounded-[22px] p-7 sm:p-8 border border-slate-200/50 flex flex-col justify-between shadow-2xs min-h-[300px] cursor-pointer"
            >
              <p className="text-slate-700 text-sm leading-relaxed tracking-normal font-normal">
                &ldquo; The nurses were compassionate, attentive, and always available whenever I needed assistance. The hospital's modern facilities, efficient service. &rdquo;
              </p>

              <div className="flex items-center gap-3.5 pt-6 mt-auto">
                <img
                  src={avatarSophie}
                  alt="Sophie Tran"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-slate-300/60"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#121a24] leading-tight">
                    Sophie Tran
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Seattle, WA
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: APPOINTMENT BANNER SECTION                                     */}
      {/* ========================================================================= */}
      <section id="appointment" className="bg-[#f6f7f9] text-slate-900 py-12 lg:py-16 px-6 lg:px-12 relative border-t border-slate-200/50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="bg-[#142337] rounded-[24px] p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-xl text-white"
          >
            {/* Background Medical Cross / ECG Pattern Overlay */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 200 H250 L270 140 L290 260 L310 170 L330 220 L350 200 H800" stroke="white" strokeWidth="4" />
                <path d="M600 50 V150 H700 V50 H600Z" fill="white" />
                <path d="M625 25 V175 H675 V25 H625Z" fill="white" />
              </svg>
            </div>

            {/* Headline */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center text-white mb-8 sm:mb-10 tracking-tight">
              Make an appointment today for a free dental checkup.
            </h2>

            {/* Form */}
            <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-end max-w-6xl mx-auto relative z-10">
              {/* Field 1: Full Name */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-200">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="Edward Bennett"
                  className="w-full bg-[#2b3c53]/80 border border-slate-400/30 rounded-2xl px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 transition-colors"
                />
              </div>

              {/* Field 2: Phone */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-200">
                  Phone *
                </label>
                <input
                  type="tel"
                  placeholder="+1 (212) 555-0100"
                  className="w-full bg-[#2b3c53]/80 border border-slate-400/30 rounded-2xl px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 transition-colors"
                />
              </div>

              {/* Field 3: Department */}
              <div className="space-y-2 relative">
                <label className="block text-xs font-semibold text-slate-200">
                  Department *
                </label>
                <div className="relative">
                  <select
                    defaultValue="Neurology"
                    className="w-full bg-[#2b3c53]/80 border border-slate-400/30 rounded-2xl px-5 py-3.5 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors appearance-none cursor-pointer pr-10"
                  >
                    <option value="Neurology" className="bg-[#142337] text-white">Neurology</option>
                    <option value="Cardiology" className="bg-[#142337] text-white">Cardiology</option>
                    <option value="Radiology" className="bg-[#142337] text-white">Radiology</option>
                    <option value="Orthopedics" className="bg-[#142337] text-white">Orthopedics</option>
                    <option value="General Medicine" className="bg-[#142337] text-white">General Medicine</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-300 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Field 4: Submit Button */}
              <div>
                <motion.button
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  type="submit"
                  className="w-full bg-white hover:bg-slate-100 text-[#121a24] font-semibold pl-6 pr-2 py-2.5 rounded-full flex items-center justify-between transition-colors shadow-md cursor-pointer group text-sm"
                >
                  <span className="font-bold">Appointment Now</span>
                  <div className="w-7 h-7 rounded-full bg-[#1d70f5] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6: HEALTH PACKAGES / PRICING SECTION                              */}
      {/* ========================================================================= */}
      <section id="pricing" className="bg-[#f6f7f9] text-slate-900 py-16 lg:py-24 px-6 lg:px-12 relative border-t border-slate-200/50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center mb-14 lg:mb-16 space-y-4"
          >
            {/* Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-1.5 rounded-md text-xs font-medium text-slate-800 shadow-2xs cursor-default"
            >
              <MedicalCrossIcon />
              <span>Health Packages</span>
            </motion.div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#121a24] leading-[1.18] tracking-tight max-w-2xl">
              Affordable health packages <br />
              for every need
            </h2>
          </motion.div>

          {/* 3 Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto items-stretch">
            {/* CARD 1: Basic Health Check */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-[#f4f6f8] rounded-[24px] p-7 sm:p-8 border border-slate-200/60 flex flex-col justify-between shadow-xs transition-shadow hover:shadow-lg cursor-pointer"
            >
              <div>
                <div className="border border-slate-300/80 bg-white px-3.5 py-1 rounded-md text-xs font-medium text-slate-700 inline-block mb-6 shadow-2xs">
                  Basic Health Check
                </div>

                <div className="text-5xl font-extrabold text-[#121a24] mb-3 tracking-tight">
                  $99
                </div>

                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  Perfect for routine wellness, this package includes essential health.
                </p>

                {/* Inner White Feature Card */}
                <div className="bg-white rounded-2xl p-6 mb-8 border border-slate-200/40 space-y-4 shadow-2xs">
                  <h4 className="text-xs font-bold text-slate-900 mb-4 tracking-wide uppercase">
                    Ideal For Routine Wellness
                  </h4>

                  <ul className="space-y-3.5 text-sm text-slate-700 font-medium">
                    <li className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-[#1d70f5] stroke-[2.5] flex-shrink-0" />
                      <span>General physician consultation</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-[#1d70f5] stroke-[2.5] flex-shrink-0" />
                      <span>Complete blood count (CBC)</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-[#1d70f5] stroke-[2.5] flex-shrink-0" />
                      <span>Blood pressure screening</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-[#e9ecef] hover:bg-[#dee2e6] text-[#121a24] font-medium pl-6 pr-1.5 py-1.5 rounded-full flex items-center justify-between transition-colors border border-slate-300/60 cursor-pointer group text-sm"
              >
                <span className="font-semibold text-slate-800">Choose Plan</span>
                <div className="w-7 h-7 rounded-full bg-[#1d70f5] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </motion.button>
            </motion.div>

            {/* CARD 2: Standard Health Check (DARK HIGHLIGHTED) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-[#192739] rounded-[24px] p-7 sm:p-8 border border-slate-700/60 text-white flex flex-col justify-between shadow-xl relative cursor-pointer"
            >
              <div>
                <div className="border border-white/30 bg-white/10 text-white px-3.5 py-1 rounded-md text-xs font-medium inline-block mb-6">
                  Standard Health Check
                </div>

                <div className="text-5xl font-extrabold text-white mb-3 tracking-tight">
                  $199
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-8">
                  A comprehensive package with advanced diagnostic tests and preventiv.
                </p>

                {/* Inner Dark Slate Feature Card */}
                <div className="bg-[#24354b] rounded-2xl p-6 mb-8 border border-white/10 space-y-4 shadow-inner">
                  <h4 className="text-xs font-bold text-white mb-4 tracking-wide uppercase">
                    Ideal For Routine Wellness
                  </h4>

                  <ul className="space-y-3.5 text-sm text-slate-200 font-medium">
                    <li className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-white stroke-[2.5] flex-shrink-0" />
                      <span>Everything in Basic</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-white stroke-[2.5] flex-shrink-0" />
                      <span>Liver function test</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-white stroke-[2.5] flex-shrink-0" />
                      <span>Chest X-ray</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-white hover:bg-slate-100 text-[#121a24] font-medium pl-6 pr-1.5 py-1.5 rounded-full flex items-center justify-between transition-colors cursor-pointer group text-sm shadow-md"
              >
                <span className="font-bold text-[#121a24]">Choose Plan</span>
                <div className="w-7 h-7 rounded-full bg-[#1d70f5] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </motion.button>
            </motion.div>

            {/* CARD 3: Premium Health Check */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-[#f4f6f8] rounded-[24px] p-7 sm:p-8 border border-slate-200/60 flex flex-col justify-between shadow-xs transition-shadow hover:shadow-lg cursor-pointer"
            >
              <div>
                <div className="border border-slate-300/80 bg-white px-3.5 py-1 rounded-md text-xs font-medium text-slate-700 inline-block mb-6 shadow-2xs">
                  Premium Health Check
                </div>

                <div className="text-5xl font-extrabold text-[#121a24] mb-3 tracking-tight">
                  $399
                </div>

                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  Our most complete package featuring full-body evaluations, specialist.
                </p>

                {/* Inner White Feature Card */}
                <div className="bg-white rounded-2xl p-6 mb-8 border border-slate-200/40 space-y-4 shadow-2xs">
                  <h4 className="text-xs font-bold text-slate-900 mb-4 tracking-wide uppercase">
                    Ideal For Routine Wellness
                  </h4>

                  <ul className="space-y-3.5 text-sm text-slate-700 font-medium">
                    <li className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-[#1d70f5] stroke-[2.5] flex-shrink-0" />
                      <span>Everything in Standard</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-[#1d70f5] stroke-[2.5] flex-shrink-0" />
                      <span>Heart health screening</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-[#1d70f5] stroke-[2.5] flex-shrink-0" />
                      <span>Vitamin D & B12 tests</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-[#e9ecef] hover:bg-[#dee2e6] text-[#121a24] font-medium pl-6 pr-1.5 py-1.5 rounded-full flex items-center justify-between transition-colors border border-slate-300/60 cursor-pointer group text-sm"
              >
                <span className="font-semibold text-slate-800">Choose Plan</span>
                <div className="w-7 h-7 rounded-full bg-[#1d70f5] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 7: FREQUENTLY ASKED QUESTIONS (FAQ)                               */}
      {/* ========================================================================= */}
      <section id="faq" className="bg-[#f6f7f9] text-slate-900 py-20 lg:py-28 px-6 lg:px-12 relative border-t border-slate-200/50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Heading & Get In Touch CTA */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 space-y-8"
            >
              <div className="space-y-4">
                {/* Badge */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-1.5 rounded-md text-xs font-medium text-slate-800 shadow-2xs cursor-default"
                >
                  <MedicalCrossIcon />
                  <span>Faq's</span>
                </motion.div>

                {/* Headline */}
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#121a24] leading-[1.18] tracking-tight">
                  Frequently asked <br className="hidden sm:inline" />
                  questions
                </h2>
              </div>

              {/* Subheading & Get in touch button */}
              <div className="space-y-4 pt-4">
                <div className="text-sm font-semibold text-slate-800">
                  <p>Need help?</p>
                  <p className="text-slate-600 font-normal">Get in touch with us</p>
                </div>

                <motion.a
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="#appointment"
                  className="bg-[#1d70f5] hover:bg-blue-600 text-white font-medium pl-6 pr-2 py-2 rounded-full inline-flex items-center gap-3.5 transition-colors text-sm shadow-md group cursor-pointer"
                >
                  <span className="font-semibold">Get In Touch</span>
                  <div className="w-7 h-7 rounded-full bg-white text-[#1d70f5] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </motion.a>
              </div>
            </motion.div>

            {/* Right Column: FAQ Accordion Stack */}
            <div className="lg:col-span-7 space-y-3.5">
              {faqData.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="bg-white rounded-[20px] p-6 sm:p-7 border border-slate-200/80 shadow-2xs transition-all hover:shadow-xs"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between text-left gap-4 cursor-pointer group"
                    >
                      <span className="text-base sm:text-lg font-bold text-[#121a24] tracking-tight group-hover:text-[#1d70f5] transition-colors">
                        {faq.question}
                      </span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-9 h-9 rounded-full bg-[#192739] text-white flex items-center justify-center shrink-0"
                      >
                        {isOpen ? (
                          <span className="text-lg font-bold leading-none select-none">−</span>
                        ) : (
                          <span className="text-lg font-bold leading-none select-none">+</span>
                        )}
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 pt-3 border-t border-slate-100 text-slate-500 text-sm leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 8: DOCTOR CTA BANNER SECTION                                       */}
      {/* ========================================================================= */}
      <section className="bg-[#f6f7f9] py-12 lg:py-16 px-6 lg:px-12 relative border-t border-slate-200/50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="bg-[#142337] rounded-[24px] overflow-hidden relative shadow-xl text-white min-h-[340px] flex flex-col lg:flex-row items-center justify-between"
          >
            {/* Background Image on Right */}
            <div className="absolute right-0 top-0 bottom-0 w-full lg:w-3/5 pointer-events-none opacity-40 lg:opacity-100">
              <img
                src={ctaDoctorBanner}
                alt="Doctor with patient"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#142337] via-[#142337]/80 to-transparent" />
            </div>

            {/* Left Content Overlay */}
            <div className="relative z-10 p-8 sm:p-12 lg:p-16 space-y-6 max-w-xl">
              {/* Badge */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 border border-slate-500/50 bg-[#1e2f47]/80 px-3.5 py-1.5 rounded-md text-xs font-medium text-white shadow-2xs backdrop-blur-xs cursor-default"
              >
                <MedicalCrossIcon />
                <span>Our Doctors</span>
              </motion.div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-white leading-[1.2] tracking-tight">
                Meet our experienced <br />
                doctors for care
              </h2>

              {/* Button */}
              <div className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const appointmentEl = document.getElementById('appointment');
                    if (appointmentEl) appointmentEl.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-white hover:bg-slate-100 text-[#121a24] font-semibold pl-6 pr-2 py-2 rounded-full inline-flex items-center gap-3.5 transition-colors text-sm shadow-md cursor-pointer group"
                >
                  <span className="font-bold">Book An Appointment</span>
                  <div className="w-7 h-7 rounded-full bg-[#1d70f5] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 9: FOOTER SECTION                                                 */}
      {/* ========================================================================= */}
      <footer className="bg-[#141f2d] text-slate-300 pt-16 lg:pt-24 pb-12 px-6 lg:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Top 4-Column Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16 lg:mb-20"
          >
            {/* Column 1: Brand & Opening Hours */}
            <div className="space-y-6">
              <div className="flex items-center gap-2.5">
                <HospicLogoIcon />
                <span className="text-2xl font-bold tracking-tight text-white">Hospic</span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-400 leading-relaxed font-medium">
                <p>Monday – Friday: 8:00 AM – 7:00 PM</p>
                <p>Saturday: 9:00 AM – 3:00 PM</p>
              </div>
            </div>

            {/* Column 2: Contact Info */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white tracking-wide">
                Contact Info
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
                <li>+1 (800) 555-0123</li>
                <li>hello@hospic.com</li>
                <li>2450 Market Street, New York,<br />NY 10001</li>
              </ul>
            </div>

            {/* Column 3: Essential Pages */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white tracking-wide">
                Essential Pages
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
                <li><a href="#hero" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About us</a></li>
                <li><a href="#appointment" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">404</a></li>
              </ul>
            </div>

            {/* Column 4: Departments */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white tracking-wide">
                Departments
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
                <li><a href="#departments" className="hover:text-white transition-colors">Cardiology</a></li>
                <li><a href="#departments" className="hover:text-white transition-colors">Neurology</a></li>
                <li><a href="#departments" className="hover:text-white transition-colors">Radiology</a></li>
                <li><a href="#departments" className="hover:text-white transition-colors">Orthopedics</a></li>
              </ul>
            </div>
          </motion.div>

          {/* Faint Background Watermark "HOSPIC" */}
          <div className="text-center select-none pointer-events-none my-6 opacity-[0.07] text-[#56749d]">
            <h1 className="text-[7rem] sm:text-[12rem] lg:text-[17rem] font-black tracking-widest leading-none uppercase">
              HOSPIC
            </h1>
          </div>

          {/* Bottom Floating White Card Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white text-slate-700 py-4 px-6 sm:px-8 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-medium border border-slate-200 shadow-md"
          >
            <div>
              ©2026, All Rights Reserved by <span className="text-[#1d70f5] font-semibold">Hospic</span>
            </div>
            <div className="text-slate-500">
              Design by Tempbix
            </div>
          </motion.div>
        </div>
      </footer>

    </div>
  );
}
