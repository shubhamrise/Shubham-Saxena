import React, { useState, useEffect } from 'react';
import { Phone, Mail, ChevronRight, Menu, X, BookOpen, GraduationCap, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenCheckout: (packageId?: string) => void;
  onOpenInquiry: () => void;
  onOpenLms?: () => void;
  onOpenBrochure?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCheckout,
  onOpenInquiry,
  onOpenLms,
  onOpenBrochure,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['exam', 'curriculum', 'eligibility', 'packages', 'fees', 'faq'];
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const el = document.getElementById(section);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'exam', label: 'The Exam' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'packages', label: 'Packages' },
    { id: 'fees', label: 'IIA Fees' },
    { id: 'faq', label: 'FAQ' },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEmailRedirect = (e: React.MouseEvent) => {
    e.preventDefault();
    const email = 'info@bncglobal.in';
    const subject = encodeURIComponent('CIA Executive Accelerator Inquiry - BNC ELEVATE');
    const body = encodeURIComponent('Hello BNC ELEVATE Admissions Team,\n\nI would like more information on the CIA Executive Accelerator program.\n\nName:\nPhone:\nQualification:\n');
    
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    } else {
      // Directly open Gmail web compose in a new tab
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
      const mailWindow = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      if (!mailWindow || mailWindow.closed || typeof mailWindow.closed === 'undefined') {
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      }
    }
  };

  return (
    <>
      {/* Top Professional Notice Bar - Solid Deep Corporate Navy with razor-sharp contrast */}
      <div className="relative z-50 bg-[#07172b] border-b border-sky-950 text-xs py-2.5 px-4 text-center text-white shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-2 text-slate-100 font-medium">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#f3bc53] shadow-[0_0_8px_#f3bc53]"></span>
            <span>IIA® Authorized Curriculum · Accounting & Risk Consulting Practice</span>
          </div>
          <div className="mx-auto sm:mx-0 flex items-center gap-3">
            <span className="font-semibold text-white">
              <span className="text-[#f3bc53] font-bold">Special Offer:</span> Save 20% on IIA exam bookings till March 2027
            </span>
            <button
              onClick={() => scrollTo('fees')}
              className="text-sky-300 hover:text-white underline font-bold cursor-pointer transition-colors"
            >
              View Fee Chart
            </button>
          </div>
          <div className="hidden md:flex items-center gap-3.5 text-slate-100 font-medium">
            <a
              href="mailto:info@bncglobal.in?subject=CIA%20Executive%20Accelerator%20Inquiry%20-%20BNC%20ELEVATE"
              onClick={handleEmailRedirect}
              className="flex items-center gap-1.5 hover:text-[#f3bc53] transition-colors cursor-pointer"
              title="Compose email to info@bncglobal.in"
            >
              <Mail className="w-3.5 h-3.5 text-[#f3bc53]" />
              <span className="font-semibold tracking-wide">info@bncglobal.in</span>
            </a>
            <span className="text-slate-600">|</span>
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-[#f3bc53] shrink-0" />
              <a href="tel:+919821375702" className="hover:text-[#f3bc53] transition-colors font-semibold tracking-wide">
                +91 98213 75702
              </a>
              <span className="text-slate-500">/</span>
              <a href="tel:+918468817267" className="hover:text-[#f3bc53] transition-colors font-semibold tracking-wide">
                +91 84688 17267
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Light Mode Sticky Header - Solid Crisp White with zero blur or fading */}
      <header className="sticky top-0 z-40 bg-white border-b border-sky-100 shadow-xs transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 sm:h-22 md:h-24 gap-4">
            {/* Zone 1: Brand Logo ONLY */}
            <div className="flex items-center shrink-0">
              <a href="#" className="inline-block group py-1" title="BNC ELEVATE - CIA Portal">
                <img
                  src="/assets/aistudio/5345cca2-44dd-42ae-bbfa-151e5c4a1c5b_62b142c3.png"
                  alt="BNC ELEVATE"
                  className="h-12 sm:h-14 md:h-16 w-auto max-h-[68px] object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-xs"
                />
              </a>
            </div>

            {/* Zone 2: Central Navigation Links */}
            <nav className="hidden lg:flex items-center justify-center flex-1 max-w-2xl mx-auto">
              <div className="flex items-center gap-0.5 xl:gap-1 px-2.5 py-1.5 rounded-full bg-sky-50/70 border border-sky-100/80 shadow-xs">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => scrollTo(link.id)}
                      className={`px-3 xl:px-4 py-2 text-xs xl:text-sm font-semibold rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-gradient-to-r from-sky-700 to-[#b58b42] text-white shadow-md shadow-sky-700/20'
                          : 'text-slate-600 hover:text-sky-800 hover:bg-white'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Zone 3: Student LMS & Primary Enrollment Action */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">


              {/* Student LMS Direct Access — Elevated Executive Tab */}
              {onOpenLms && (
                <button
                  type="button"
                  onClick={onOpenLms}
                  className="group relative inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#fae1a4] bg-gradient-to-r from-[#0a1d38] via-[#102a4e] to-[#1c1a12] hover:from-[#0f294d] hover:to-[#2a2210] border border-[#d4a853]/70 hover:border-[#f1bd5b] rounded-xl shadow-md shadow-sky-950/20 hover:shadow-[#b58b42]/30 transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                  title="Launch Student LMS Portal"
                >
                  <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#fae1a4] to-[#b58b42] text-[#071322] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-3.5 h-3.5 stroke-[2.4]" />
                  </span>
                  <span className="text-white">Student Portal</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#f1bd5b] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              )}

              {/* Primary Enrollment Button with Reflection Effect */}
              <button
                onClick={() => onOpenCheckout()}
                className="btn-reflection inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-sky-700 via-sky-800 to-[#b58b42] hover:from-sky-800 hover:to-[#9e7735] rounded-xl shadow-md shadow-sky-800/25 hover:shadow-[#b58b42]/30 transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Enroll Now</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:text-slate-900"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">


            <div className="grid grid-cols-1 gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="flex items-center justify-between w-full px-4 py-3 rounded-lg text-left text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-950 transition-colors"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-amber-500" />
                </button>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCheckout();
                }}
                className="btn-reflection w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-sky-700 via-sky-800 to-[#b58b42] text-white shadow-md shadow-sky-800/25"
              >
                <span>Enroll Now</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              {onOpenLms && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLms();
                  }}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-sm font-extrabold text-white bg-gradient-to-r from-[#0a1d38] via-[#102a4e] to-[#231b0e] border border-[#d4a853]/70 shadow-md cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4 text-[#f1bd5b]" />
                  <span>Open Student LMS Portal</span>
                  <ArrowUpRight className="w-4 h-4 text-[#f1bd5b]" />
                </button>
              )}


              <div className="pt-2 border-t border-slate-100 flex flex-col gap-1.5 text-xs text-slate-600 px-1">
                <a
                  href="mailto:info@bncglobal.in?subject=CIA%20Executive%20Accelerator%20Inquiry%20-%20BNC%20ELEVATE"
                  onClick={handleEmailRedirect}
                  className="flex items-center gap-2 py-1 text-slate-700 hover:text-[#b58b42] cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 text-[#b58b42]" />
                  <span className="font-semibold">info@bncglobal.in</span>
                </a>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 py-1 text-slate-700">
                  <Phone className="w-3.5 h-3.5 text-[#b58b42] shrink-0" />
                  <a href="tel:+919821375702" className="font-semibold hover:text-[#b58b42]">
                    +91 98213 75702
                  </a>
                  <span className="text-slate-400">/</span>
                  <a href="tel:+918468817267" className="font-semibold hover:text-[#b58b42]">
                    +91 84688 17267
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
