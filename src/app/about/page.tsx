"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { User, BookOpen, Heart, MapPin, ArrowRight } from "lucide-react"; 

export default function About() {
  const [activeTab, setActiveTab] = useState("intro");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Custom CSS for animations (same as previous component for consistency)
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

  return (
    <div className="min-h-screen flex flex-col bg-[#90E0EF] font-sans overflow-x-hidden selection:bg-[#00B4D8] selection:text-white">
      <style>{customStyles}</style>

      {/* Header */}
      <header className="sticky top-0 z-50 flex flex-col md:flex-row justify-between items-center bg-[#00B4D8]/95 backdrop-blur-sm px-6 py-4 shadow-xl shadow-cyan-900/10 transition-all duration-300">
        <div className="flex items-center gap-3 mb-4 md:mb-0 group cursor-pointer">
          <div className="w-12 h-12 bg-white rounded-full p-0.5 flex items-center justify-center overflow-hidden shadow-md group-hover:rotate-12 transition-transform duration-500">
             <img 
               src="kath.jpg" 
               alt="Angel Kathlene's Space"
               className="w-full h-full object-cover rounded-full"
               onError={(e) => { e.currentTarget.src = 'https://placehold.co/100x100/00B4D8/ffffff?text=AK'; }}
             />
          </div>
          <span className="text-2xl md:text-3xl font-bold text-white tracking-wide drop-shadow-md group-hover:text-cyan-50 transition-colors">
            Angel Kathlene's Space
          </span>
        </div>  
        
        <nav className="flex gap-2 md:gap-6 text-white font-medium bg-black/5 p-1.5 rounded-full md:bg-transparent md:p-0">
          {[
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
            { name: 'Education', path: '/education' },
            { name: 'Hobbies', path: '/hobbies' },
            { name: 'Contact', path: '/contact' }
          ].map((link) => (
            <Link 
              key={link.name}
              href={link.path} 
              className={`px-4 py-2 rounded-full transition-all duration-300 ${
                link.name === 'About' 
                ? 'bg-white text-[#00B4D8] shadow-md font-bold' 
                : 'hover:bg-white/20 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </header>
      
      {/* Main Content */}
      <main className="flex flex-col items-center justify-center flex-grow py-12 px-4">
        
        {/* Card Container */}
        <div className="bg-white/95 backdrop-blur-md shadow-2xl shadow-cyan-600/20 rounded-[2rem] p-8 md:p-12 max-w-3xl w-full border-t-[12px] border-[#00B4D8] animate-fade-scale relative overflow-hidden">
          
          {/* Decorative background blob */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#00B4D8]/5 rounded-full blur-3xl pointer-events-none"></div>

          {/* Profile Section */}
          <div className="flex flex-col items-center mb-10 relative z-10">
            <div className="relative group">
              {/* Glowing ring behind image */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#00B4D8] to-cyan-300 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
              
              <div className="relative p-1 bg-white rounded-full mb-6 w-[150px] h-[150px] flex items-center justify-center shadow-inner animate-float">
                <img 
                  src="kath.jpg" 
                  alt="Profile Pic" 
                  className="rounded-full border-4 border-white object-cover w-full h-full shadow-lg" 
                  onError={(e) => { e.currentTarget.src = 'https://placehold.co/400x400/00B4D8/ffffff?text=AK'; }}
                />
              </div>
            </div>

            <h1 className="text-4xl font-extrabold text-[#0077b6] tracking-tight mb-2">Angel Kathlene</h1>
            
            <div className="flex items-center gap-2 text-[#00B4D8] bg-cyan-50 px-4 py-1.5 rounded-full font-medium shadow-sm">
              <MapPin size={16} />
              <span>Naga College Foundation Inc.</span>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="flex p-1 bg-gray-100 rounded-xl mb-8 relative shadow-inner">
            {["intro", "background", "dream"].map((tab) => (
               <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`flex-1 py-3 text-sm font-bold uppercase tracking-wide rounded-lg transition-all duration-300 ${
                 activeTab === tab
                   ? "bg-white text-[#00B4D8] shadow-md transform scale-100"
                   : "text-gray-400 hover:text-gray-600 hover:bg-gray-200"
               }`}
             >
               {tab === 'intro' ? 'Who am I?' : tab === 'background' ? 'Background' : 'Dream Course'}
             </button>
            ))}
          </div>

          {/* Tab Content Area */}
          <div className="bg-[#F0FAFC] p-8 rounded-2xl min-h-[200px] shadow-inner border border-[#00B4D8]/10 relative overflow-hidden transition-all duration-500">
            
            {activeTab === "intro" && (
              <div className="space-y-4 animate-fade-scale">
                <div className="flex items-center gap-3 text-[#00B4D8] font-bold text-xl">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-[#00B4D8]">
                    <User size={20} />
                  </div>
                  <h2>The Basics</h2>
                </div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Hi! I'm <span className="font-bold text-[#0077b6]">Angel Kathlene</span>. I am currently a 2nd-year IT student.
                  I am a resilient student navigating the world of technology with a passion for learning new systems.
                </p>
              </div>
            )}

            {activeTab === "background" && (
              <div className="space-y-4 animate-fade-scale">
                  <div className="flex items-center gap-3 text-[#00B4D8] font-bold text-xl">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-[#00B4D8]">
                    <BookOpen size={20} />
                  </div>
                  <h2>Why IT?</h2>
                </div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  I pursued this course because it is highly in-demand. It was a natural progression for me, as my 
                  Senior High School strand was <span className="font-semibold text-[#0077b6] bg-cyan-100 px-1 rounded">Computer System Servicing (CSS)</span>.
                </p>
              </div>
            )}

            {activeTab === "dream" && (
              <div className="space-y-4 animate-fade-scale">
                  <div className="flex items-center gap-3 text-[#00B4D8] font-bold text-xl">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-pink-500">
                    <Heart size={20} className="fill-current" />
                  </div>
                  <h2>From Tourism to Tech</h2>
                </div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  My dream course was actually <span className="font-bold text-pink-500">Tourism</span>. However, I couldn't pursue it due to a medical condition involving my ears. 
                  My doctor forbade me from the required swimming training to prevent bacterial damage.
                </p>
                <div className="mt-4 p-4 bg-white rounded-xl border-l-4 border-[#00B4D8] shadow-sm italic text-gray-500 font-medium flex gap-2">
                   <span>"Sometimes a closed door leads to a better path."</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#00B4D8] text-white text-center py-6 mt-auto shadow-inner shadow-black/10">
        <p className="font-medium flex items-center justify-center gap-2">
          Made with <Heart size={16} className="fill-white text-white" /> by Angel Kathlene&copy; 2025
        </p>
      </footer>
    </div>
  );
}