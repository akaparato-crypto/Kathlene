"use client";

import React, { useState, useEffect } from 'react';
import { 
  User, 
  BookOpen, 
  Heart, 
  MapPin, 
  School, 
  GraduationCap,
  Menu,
  X,
  ArrowLeft,
  Send,
  Globe,
  Star,
  Facebook, 
  Instagram
} from 'lucide-react';

// --- Types ---
type ViewState = 'home' | 'about' | 'education' | 'hobbies' | 'contact';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Helper to change view
  const navigateTo = (view: ViewState) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Custom CSS for Animations ---
  const customStyles = `
    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
      100% { transform: translateY(0px); }
    }
    @keyframes fadeInScale {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    .animate-float {
      animation: float 4s ease-in-out infinite;
    }
    .animate-fade-scale {
      animation: fadeInScale 0.5s ease-out forwards;
    }
  `;

  // --- Components ---

  const HomeSection = () => (
    <div className="flex flex-col items-center justify-center flex-grow py-20 px-4 text-center space-y-8 animate-fade-scale">
       <div className="relative group">
         <div className="absolute -inset-1 bg-gradient-to-r from-[#00B4D8] to-[#0077b6] rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
         <div className="relative w-56 h-56 bg-white rounded-full p-2 shadow-2xl shadow-cyan-500/30 mx-auto overflow-hidden animate-float">
           <img 
             src="kath.jpg" 
             alt="Angel Kathlene"
             className="w-full h-full object-cover rounded-full bg-slate-200"
             onError={(e) => {
               e.currentTarget.src = 'https://placehold.co/400x400/00B4D8/ffffff?text=AK';
             }}
           />
         </div>
       </div>

       <div className="space-y-4 max-w-2xl">
         <h1 className="text-4xl md:text-7xl font-extrabold text-[#0077b6] drop-shadow-sm tracking-tight">
           Welcome to <br/>
           <span className="text-white drop-shadow-lg text-shadow-stroke">Angel Kathlene's Space</span>
         </h1>
         <p className="text-lg text-[#0077b6]/80 font-medium max-w-lg mx-auto">
            Exploring technology, embracing challenges, and building the future one line of code at a time.
         </p>
         
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-12 w-full max-w-4xl mx-auto px-4">
            {[
              { id: 'about', label: 'About Me', icon: <User size={18} /> },
              { id: 'education', label: 'Education', icon: <GraduationCap size={18} /> },
              { id: 'hobbies', label: 'Hobbies', icon: <Heart size={18} /> },
              { id: 'contact', label: 'Contact', icon: <Send size={18} /> },
            ].map((btn) => (
              <button 
                key={btn.id}
                onClick={() => navigateTo(btn.id as ViewState)} 
                className="group relative bg-white text-[#00B4D8] border border-[#00B4D8]/20 px-6 py-4 rounded-2xl font-bold 
                shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/40 hover:bg-[#00B4D8] hover:text-white 
                transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center gap-2"
              >
                {btn.icon}
                {btn.label}
              </button>
            ))}
         </div>
       </div>
    </div>
  );

  const AboutSection = () => {
    const [activeTab, setActiveTab] = useState("intro");

    return (
      <div className="flex flex-col items-center justify-center flex-grow py-12 px-4 animate-fade-scale">
        <div className="w-full max-w-3xl mb-8">
          <button 
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 text-lg font-bold text-[#00B4D8] bg-white px-6 py-3 rounded-full shadow-lg shadow-cyan-900/10 hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <ArrowLeft size={24} /> Back to Home
          </button>
        </div>

        <div className="bg-white/95 backdrop-blur-sm shadow-2xl shadow-cyan-500/20 rounded-3xl p-8 md:p-12 max-w-3xl w-full border-t-[12px] border-[#00B4D8] relative overflow-hidden">
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00B4D8]/5 rounded-bl-full -z-10"></div>
          
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
            <div className="relative">
              <div className="absolute inset-0 bg-[#00B4D8] rounded-full blur-md opacity-50 animate-pulse"></div>
              <div className="relative p-1 bg-white rounded-full w-[140px] h-[140px] flex items-center justify-center shadow-inner">
                <img 
                  src="kath.jpg"
                  alt="Profile Pic" 
                  className="rounded-full object-cover w-full h-full bg-slate-200"
                  onError={(e) => {
                      e.currentTarget.src = 'https://placehold.co/400x400/00B4D8/ffffff?text=AK';
                  }}
                />
              </div>
            </div>
            
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-extrabold text-[#0077b6]">Angel Kathlene</h1>
              <div className="flex items-center justify-center md:justify-start gap-2 text-[#00B4D8] mt-2 font-medium bg-blue-50 px-4 py-1.5 rounded-full inline-flex">
                <MapPin size={16} />
                <span>Naga College Foundation Inc.</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex p-1 bg-gray-100/80 rounded-xl mb-8 relative">
            {["intro", "background", "dream"].map((tab) => (
               <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`flex-1 py-3 text-sm font-bold uppercase tracking-wide rounded-lg transition-all duration-300 ${
                 activeTab === tab
                   ? "bg-white text-[#00B4D8] shadow-md transform scale-100"
                   : "text-gray-400 hover:text-gray-600 hover:bg-gray-200/50"
               }`}
             >
               {tab === 'intro' ? 'Who am I?' : tab === 'background' ? 'My Background' : 'Dream Course'}
             </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-[#F0FAFC] p-8 rounded-2xl min-h-[180px] shadow-inner border border-[#00B4D8]/10 transition-all duration-500">
            {activeTab === "intro" && (
              <div className="space-y-4 animate-fade-scale">
                <div className="flex items-center gap-3 text-[#00B4D8] font-bold text-xl">
                  <User className="fill-current" size={24} />
                  <h2>The Basics</h2>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Hi! I'm <span className="font-bold text-[#0077b6]">Angel Kathlene</span>. I am currently a 2nd-year IT student.
                  I am a resilient student navigating the world of technology with a passion for learning new systems.
                </p>
              </div>
            )}

            {activeTab === "background" && (
              <div className="space-y-4 animate-fade-scale">
                <div className="flex items-center gap-3 text-[#00B4D8] font-bold text-xl">
                  <BookOpen className="fill-current" size={24} />
                  <h2>Why IT?</h2>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  I pursued this course because it is highly in-demand. It was a natural progression for me, as my 
                  Senior High School strand was <span className="font-semibold text-[#0077b6]">Computer System Servicing (CSS)</span>.
                </p>
              </div>
            )}

            {activeTab === "dream" && (
              <div className="space-y-4 animate-fade-scale">
                <div className="flex items-center gap-3 text-[#00B4D8] font-bold text-xl">
                  <Heart className="fill-current" size={24} />
                  <h2>From Tourism to Tech</h2>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  My dream course was actually <span className="font-bold text-pink-500">Tourism</span>. However, I couldn't pursue it due to a medical condition involving my ears. 
                  My doctor forbade me from the required swimming training.
                </p>
                <div className="bg-white p-4 rounded-xl border-l-4 border-[#00B4D8] shadow-sm italic text-gray-500">
                  "Sometimes a closed door leads to a better path."
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const EducationSection = () => {
    const educationData = [
      {
        id: 1,
        level: "Primary",
        school: "Calabang Central Division Pilot School",
        logo: "OIP.jpg", 
        color: "border-blue-400 shadow-blue-200",
        bgIcon: "bg-blue-100",
        textIcon: "text-blue-500",
        icon: <BookOpen className="w-5 h-5" />
      },
      {
        id: 2,
        level: "Secondary",
        school: "Calabanga National Science High School",
        logo: "cnshs.jpg", 
        color: "border-cyan-400 shadow-cyan-200",
        bgIcon: "bg-cyan-100",
        textIcon: "text-cyan-500",
        icon: <School className="w-5 h-5" />
      },
      {
        id: 3,
        level: "Tertiary",
        school: "Bachelor of Science in Information Technology - Naga College Foundation Inc.",
        logo: "NCF.png", 
        color: "border-teal-400 shadow-teal-200",
        bgIcon: "bg-teal-100",
        textIcon: "text-teal-500",
        icon: <GraduationCap className="w-5 h-5" />
      },
    ];

    return (
      <div className="flex flex-col items-center justify-center flex-grow py-12 px-4 md:px-6 animate-fade-scale">
        <div className="w-full max-w-4xl">
          
          <div className="mb-8">
            <button 
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2 text-lg font-bold text-[#00B4D8] bg-white px-6 py-3 rounded-full shadow-lg shadow-cyan-900/10 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <ArrowLeft size={24} /> Back to Home
            </button>
          </div>

          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0077b6] drop-shadow-sm mb-2">
              My Journey
            </h1>
            <p className="text-white font-medium drop-shadow-md">The schools that shaped me.</p>
          </div>

          <div className="grid gap-8">
            {educationData.map((edu, index) => (
              <div 
                key={edu.id}
                style={{ animationDelay: `${index * 150}ms` }}
                className={`group relative bg-white rounded-2xl overflow-hidden flex flex-col md:flex-row items-center p-6 gap-6 
                border-l-8 ${edu.color} shadow-xl hover:shadow-2xl hover:shadow-cyan-500/20 
                transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.01] animate-fade-scale opacity-0 fill-mode-forwards`}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-full -z-0 opacity-50 group-hover:bg-gray-100 transition-colors"></div>

                <div className="flex-shrink-0 z-10">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg overflow-hidden flex items-center justify-center bg-white group-hover:rotate-3 transition-transform duration-500">
                    <img 
                      src={edu.logo} 
                      alt={`${edu.level} Logo`} 
                      className="w-full h-full object-cover" 
                      onError={(e) => {
                          e.currentTarget.src = 'https://placehold.co/200x200/f3f4f6/9ca3af?text=Logo';
                      }}
                    />
                  </div>
                </div>

                <div className="flex-grow text-center md:text-left space-y-3 z-10">
                  <div className={`inline-flex items-center gap-2 ${edu.bgIcon} ${edu.textIcon} px-3 py-1 rounded-full font-bold uppercase tracking-wider text-xs shadow-sm`}>
                    {edu.icon}
                    <span>{edu.level}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 leading-tight group-hover:text-[#00B4D8] transition-colors">
                    {edu.school}
                  </h2>
                  <div className="h-1 w-12 bg-gray-200 rounded-full mx-auto md:mx-0 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:via-[#00B4D8] group-hover:to-transparent transition-all duration-700"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const HobbiesSection = () => (
    <div className="flex-grow flex flex-col items-center justify-center py-12 px-6 animate-fade-scale">
      
      <div className="w-full max-w-3xl mb-8">
        <button 
          onClick={() => navigateTo('home')}
          className="flex items-center gap-2 text-lg font-bold text-[#00B4D8] bg-white px-6 py-3 rounded-full shadow-lg shadow-cyan-900/10 hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          <ArrowLeft size={24} /> Back to Home
        </button>
      </div>

      <div className="bg-white/80 backdrop-blur-md p-8 md:p-14 rounded-[3rem] shadow-2xl shadow-cyan-600/20 max-w-3xl w-full border border-white">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#0077b6] mb-12 text-center tracking-tight">
          Things I Love
        </h1>
        
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: "📚", text: "Reading Wattpad", sub: "Getting lost in stories" },
            { icon: "💻", text: "K-Dramas", sub: "Binge watching series" },
            { icon: "✈️", text: "Traveling", sub: "Exploring new places" },
            { icon: "💵", text: "Money Collection", sub: "Keeping new bills" },
          ].map((hobby, idx) => (
             <li key={idx} className="flex items-center gap-4 group p-4 bg-white rounded-2xl shadow-md hover:shadow-xl hover:shadow-cyan-200 transition-all duration-300 transform hover:-translate-y-2 cursor-default border border-transparent hover:border-cyan-100">
               <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#00B4D8] to-[#0077b6] text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 text-2xl">
                 {hobby.icon}
               </div>
               <div>
                 <span className="block text-xl font-bold text-gray-700 group-hover:text-[#00B4D8] transition-colors">{hobby.text}</span>
                 <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">{hobby.sub}</span>
               </div>
             </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const ContactSection = () => {
    // 1. Local State for contact form
    const [formData, setFormData] = useState({
      name: '',
      phone: '',
      email: '',
      message: ''
    });

    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
    const [copied, setCopied] = useState('');

    // 2. Handlers
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setStatus('loading');
      // Simulate network request
      setTimeout(() => {
        setStatus('success');
        setFormData({ name: '', phone: '', email: '', message: '' });
      }, 2000);
    };

    const handleCopy = (text: string, label: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => {
            setCopied(label);
            setTimeout(() => setCopied(''), 2000);
          })
          .catch((err) => {
            console.error("Failed to copy:", err);
          });
      } else {
        console.warn("Clipboard API is not supported in this environment (likely not HTTPS).");
      }
    };

    const resetForm = () => setStatus('idle');

    return (
      <div className="flex-grow flex flex-col items-center justify-center p-4 md:p-8 animate-fade-scale">
        
        {/* Back Button */}
        <div className="w-full max-w-[1200px] mb-6">
          <button 
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 text-lg font-bold text-[#00B4D8] bg-white px-6 py-3 rounded-full shadow-lg shadow-cyan-900/10 hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <ArrowLeft size={24} /> Back to Home
          </button>
        </div>

        {/* Glass Card */}
        <div className="bg-white/70 backdrop-blur-xl border border-white/50 rounded-[2rem] shadow-2xl shadow-cyan-900/10 flex flex-col lg:flex-row overflow-hidden max-w-[1200px] w-full min-h-[600px]">

          {/* LEFT PANEL: Contact Info */}
          <div className="w-full lg:w-5/12 bg-slate-900 text-white p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden">
            
            {/* Subtle Texture Overlay */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
            
            <div className="relative z-10">
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">Let's Talk</h1>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                Whether you have a question, a proposal, or just want to say hello, I'm always open to discussing new opportunities.
              </p>

              <div className="space-y-6">
                
                {/* School Email Item (Clickable) */}
                <button 
                  onClick={() => handleCopy('akaparato@gbox.ncf.edu.ph', 'school_email')}
                  className="w-full text-left group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer relative"
                >
                  <div className="p-3 bg-cyan-500/20 rounded-full text-cyan-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">School Email</p>
                    <p className="text-white font-medium break-all">akaparato@gbox.ncf.edu.ph</p>
                  </div>
                  {copied === 'school_email' && <span className="absolute right-4 text-xs text-green-400 font-bold animate-pulse">Copied!</span>}
                </button>

                {/* Personal Email Item (Clickable) */}
                <button 
                  onClick={() => handleCopy('akathleneparato@gmail.com', 'personal_email')}
                  className="w-full text-left group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer relative"
                >
                  <div className="p-3 bg-cyan-500/20 rounded-full text-cyan-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Personal Email</p>
                    <p className="text-white font-medium break-all">akathleneparato@gmail.com</p>
                  </div>
                  {copied === 'personal_email' && <span className="absolute right-4 text-xs text-green-400 font-bold animate-pulse">Copied!</span>}
                </button>

                {/* Phone Item (Clickable) */}
                <button 
                  onClick={() => handleCopy('0954-239-9259', 'phone')}
                  className="w-full text-left group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer relative"
                >
                  <div className="p-3 bg-cyan-500/20 rounded-full text-cyan-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Phone</p>
                    <p className="text-white font-medium">0954-239-9259</p>
                  </div>
                  {copied === 'phone' && <span className="absolute right-4 text-xs text-green-400 font-bold animate-pulse">Copied!</span>}
                </button>

              </div>
            </div>

            {/* Footer / Socials - ADDED FACEBOOK HERE */}
            <div className="relative z-10 mt-12">
               <h3 className="text-xs font-bold tracking-wider mb-4 opacity-50 uppercase">Follow Me</h3>
               <div className="flex gap-4">
                  {/* FACEBOOK BUTTON */}
                  <a 
                    href="https://www.facebook.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-all text-slate-300"
                  >
                    <Facebook size={20} />
                  </a>

                  {/* INSTAGRAM BUTTON */}
                  <a 
                    href="https://www.instagram.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-all text-slate-300"
                  >
                    <Instagram size={20} />
                  </a>
               </div>
            </div>
          </div>

          {/* RIGHT PANEL: Form or Success State */}
          <div className="w-full lg:w-7/12 p-10 lg:p-16 flex flex-col justify-center bg-white relative">
            
            {status === 'success' ? (
              // --- SUCCESS VIEW ---
              <div className="flex flex-col items-center justify-center text-center h-full animate-[fadeIn_0.5s_ease-out]">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-[bounce_1s_infinite]">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-12 h-12 text-green-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-slate-800 mb-2">Message Sent!</h3>
                <p className="text-slate-500 mb-8 max-w-sm">Thanks for reaching out, {formData.name || 'friend'}. I'll get back to your email as soon as possible.</p>
                
                <button 
                  onClick={resetForm}
                  className="text-cyan-600 font-semibold hover:text-cyan-700 underline underline-offset-4 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              // --- FORM VIEW ---
              <form onSubmit={handleSubmit} className="space-y-8 w-full">
                 <h2 className="text-2xl font-bold text-slate-800">Send a Message</h2>
                
                {/* Name & Phone Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="peer w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all placeholder-transparent"
                      placeholder="Name"
                    />
                    <label htmlFor="name" className="absolute left-4 -top-2.5 bg-white px-1 text-slate-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3.5 peer-placeholder-shown:left-4 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-cyan-600">
                      Your Name
                    </label>
                  </div>
                  
                  <div className="relative group">
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="peer w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all placeholder-transparent"
                      placeholder="Phone"
                    />
                    <label htmlFor="phone" className="absolute left-4 -top-2.5 bg-white px-1 text-slate-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3.5 peer-placeholder-shown:left-4 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-cyan-600">
                      Phone Number
                    </label>
                  </div>
                </div>

                {/* Email Input */}
                <div className="relative group">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="peer w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all placeholder-transparent"
                    placeholder="Email"
                  />
                  <label htmlFor="email" className="absolute left-4 -top-2.5 bg-white px-1 text-slate-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3.5 peer-placeholder-shown:left-4 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-cyan-600">
                    Email Address
                  </label>
                </div>

                {/* Message Input */}
                <div className="relative group">
                  <textarea
                    name="message"
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="peer w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all placeholder-transparent resize-none"
                    placeholder="Message"
                  ></textarea>
                  <label htmlFor="message" className="absolute left-4 -top-2.5 bg-white px-1 text-slate-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3.5 peer-placeholder-shown:left-4 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-cyan-600">
                    Your Message
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2
                    ${status === 'loading' ? 'bg-slate-400 cursor-not-allowed' : 'bg-cyan-500 hover:bg-cyan-600 hover:shadow-cyan-500/30 hover:-translate-y-1'}
                  `}
                >
                  {status === 'loading' ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 -rotate-45 relative top-[-1px]">
                        <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#90E0EF] font-sans selection:bg-[#00B4D8] selection:text-white overflow-x-hidden">
      <style>{customStyles}</style>

      {/* Header */}
      <header className="sticky top-0 z-50 flex flex-col md:flex-row justify-between items-center bg-[#00B4D8]/95 backdrop-blur-sm px-6 py-4 shadow-xl shadow-cyan-900/10 transition-all">
        <div className="w-full md:w-auto flex items-center justify-between mb-2 md:mb-0">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigateTo('home')}>
            <div className="w-12 h-12 bg-white rounded-full p-0.5 flex items-center justify-center overflow-hidden shadow-md group-hover:rotate-12 transition-transform duration-500">
               <img 
                 src="kath.jpg" 
                 alt="Angel Kathlene's Space" 
                 className="w-full h-full object-cover rounded-full bg-slate-200"
                 onError={(e) => {
                   e.currentTarget.src = 'https://placehold.co/100x100/00B4D8/ffffff?text=AK';
                 }}
               />
            </div>
            <span className="text-xl md:text-2xl font-bold text-white tracking-wide group-hover:text-cyan-50 transition-colors">
              Angel Kathlene's Space
            </span>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white hover:bg-white/20 p-2 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-2 text-white font-medium bg-black/10 p-1 rounded-full">
          {['Home', 'About', 'Education', 'Hobbies', 'Contact'].map((item) => {
            const view = item.toLowerCase() as ViewState;
            const isActive = currentView === view;
            return (
              <button
                key={item}
                onClick={() => navigateTo(view)}
                className={`px-5 py-2 rounded-full transition-all duration-300 ${
                  isActive 
                  ? 'bg-white text-[#00B4D8] shadow-md font-bold' 
                  : 'hover:bg-white/20 hover:text-white'
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Mobile Nav */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} w-full`}>
           <nav className="flex flex-col w-full gap-2 text-white font-medium mt-4 pb-2 text-center border-t border-white/20 pt-4">
            {['Home', 'About', 'Education', 'Hobbies', 'Contact'].map((item) => {
              const view = item.toLowerCase() as ViewState;
              return (
                <button
                  key={item}
                  onClick={() => navigateTo(view)}
                  className={`hover:text-cyan-100 transition-colors py-3 rounded-lg ${currentView === view ? 'bg-white/20 font-bold' : ''}`}
                >
                  {item}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col">
        {currentView === 'home' && <HomeSection />}
        {currentView === 'about' && <AboutSection />}
        {currentView === 'education' && <EducationSection />}
        {currentView === 'hobbies' && <HobbiesSection />}
        {currentView === 'contact' && <ContactSection />}
      </main>

      {/* Footer */}
      <footer className="bg-[#00B4D8] text-white text-center py-6 mt-auto shadow-inner shadow-black/10">
        <p className="font-medium flex items-center justify-center gap-2">
           Made with <Heart size={16} className="fill-white text-white" /> by Angel Kathlene &copy; 2025
        </p>
      </footer>
    </div>
  );
}