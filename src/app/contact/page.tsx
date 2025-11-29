'use client';

import React, { useState } from 'react';

const ContactPage = () => {
  // 1. State for form inputs
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  // 2. State for UI status (idle, loading, success)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  
  // 3. State for clipboard feedback
  const [copied, setCopied] = useState('');

  // Handle typing in inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle Form Submission (Simulated)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate a network request (2 seconds delay)
    // In a real app, you would replace this with an API call (e.g., EmailJS or your backend)
    setTimeout(() => {
      setStatus('success');
      // Optional: Clear form data here if you want
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 2000);
  };

  // Handle "Copy to Clipboard"
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    // Hide the "Copied!" message after 2 seconds
    setTimeout(() => setCopied(''), 2000);
  };

  // Reset form to send another message
  const resetForm = () => {
    setStatus('idle');
  };

  return (
    <main className="min-h-screen bg-slate-50 relative font-sans selection:bg-cyan-500 selection:text-white overflow-hidden">
      
      {/* --- Background Decorative Blobs --- */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-cyan-200/40 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-200/40 rounded-full blur-3xl opacity-50"></div>
      </div>

      {/* --- Back to Home Button --- */}
      <div className="absolute top-6 left-6 z-20">
        <button 
          onClick={() => console.log("Navigate Home")} // Replace with your router logic, e.g., router.push('/')
          className="group flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-full text-slate-600 hover:text-cyan-700 hover:border-cyan-200 transition-all shadow-sm hover:shadow-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          <span className="font-medium text-sm">Back to Home</span>
        </button>
      </div>

      {/* --- Main Content Container --- */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4 md:p-8">
        
        {/* Glass Card */}
        <div className="bg-white/70 backdrop-blur-xl border border-white/50 rounded-[2rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row overflow-hidden max-w-[1200px] w-full min-h-[600px]">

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
                
                {/* Email Item (Clickable) */}
                <button 
                  onClick={() => handleCopy('kathlene@cbsua.edu.ph', 'email')}
                  className="w-full text-left group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer relative"
                >
                  <div className="p-3 bg-cyan-500/20 rounded-full text-cyan-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Email</p>
                    <p className="text-white font-medium break-all">akaparato@gbox.ncf.edu.ph</p>
                  </div>
                  {copied === 'email' && <span className="absolute right-4 text-xs text-green-400 font-bold animate-pulse">Copied!</span>}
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

            {/* Footer / Socials */}
            <div className="relative z-10 mt-12">
               <h3 className="text-xs font-bold tracking-wider mb-4 opacity-50 uppercase">Follow Me</h3>
               <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-all text-slate-300">
                    {/* Facebook Icon */}
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-all text-slate-300">
                    {/* Instagram Icon */}
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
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
    </main>
  );
};

export default ContactPage;