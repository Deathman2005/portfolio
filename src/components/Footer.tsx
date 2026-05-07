"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Mail, 
  ArrowUp, 
  ChevronRight, 
  MessageSquare,
  Globe
} from "lucide-react";

const USERNAMES = {
  leetcode: "anurag-11",
  github: "Anuragpraj",
  linkedin: "anuragkprajapati"
};

// Custom SVG Icons
const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const LeetcodeIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0a0a0a] pt-32 pb-12 px-6 md:px-20 relative overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute bottom-2 left-0 w-full text-center text-[5.5vw] font-bold text-white/[0.015] select-none pointer-events-none whitespace-nowrap leading-none tracking-[0.05em]">
        ANURAG KUMAR PRAJAPATI
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* CONTACT FORM & INFO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-16"
          >
            <div>
              <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-8">
                Let's build the <span className="font-medium italic">future</span> together.
              </h2>
              <p className="text-white/40 text-lg max-w-md font-light leading-relaxed">
                Interested in a project or just want to say hi? Drop a message and let's connect instantly.
              </p>
            </div>

            <div className="space-y-12">
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Direct Email</p>
                <a href="mailto:anuragkumar8prajapati@gmail.com" className="text-2xl md:text-3xl font-light text-white hover:text-white/60 transition-colors flex items-center gap-4 group">
                  <Mail size={24} className="text-white/20 group-hover:text-white transition-colors" />
                  Email Me
                </a>
              </div>
              
              <div className="space-y-6">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Social Pulse</p>
                <div className="flex gap-10">
                  <a href={`https://github.com/${USERNAMES.github}`} target="_blank" rel="noreferrer" className="text-white/30 hover:text-white transition-all transform hover:scale-125">
                    <GithubIcon size={28} />
                  </a>
                  <a href={`https://linkedin.com/in/${USERNAMES.linkedin}`} target="_blank" rel="noreferrer" className="text-white/30 hover:text-white transition-all transform hover:scale-125">
                    <LinkedinIcon size={28} />
                  </a>
                  <a href={`https://leetcode.com/${USERNAMES.leetcode}`} target="_blank" rel="noreferrer" className="text-white/30 hover:text-white transition-all transform hover:scale-125">
                    <LeetcodeIcon size={28} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:pl-20"
          >
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name');
                const message = formData.get('message');
                const whatsappNumber = "919924681662"; 
                const text = `Hi Anurag, I'm ${name}. ${message}`;
                window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
              }}
              className="space-y-10 bg-white/[0.02] border border-white/5 p-10 md:p-12 rounded-[3rem] hover:border-white/10 transition-all duration-700"
            >
              <div className="relative group">
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b border-white/10 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-white transition-colors font-light"
                />
                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-focus-within:w-full transition-all duration-500" />
              </div>
              
              <div className="relative group">
                <textarea 
                  name="message"
                  required
                  placeholder="Your Message"
                  rows={4}
                  className="w-full bg-transparent border-b border-white/10 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-white transition-colors font-light resize-none"
                />
                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-focus-within:w-full transition-all duration-500" />
              </div>

              <button 
                type="submit"
                className="w-full flex items-center justify-center gap-4 px-10 py-5 rounded-full bg-white text-[#0a0a0a] text-sm font-bold hover:bg-white/90 hover:scale-[1.02] transition-all group"
              >
                Connect on WhatsApp
                <MessageSquare size={18} className="group-hover:rotate-12 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>

        {/* BOTTOM NAVIGATION SECTION */}
        <div className="pt-16 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Navigation</p>
            <ul className="space-y-4">
              {['Home', 'Projects', 'Experience', 'Skills'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-sm text-white/40 hover:text-white transition-colors flex items-center gap-2 group">
                    <ChevronRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Services</p>
            <ul className="space-y-4">
              {['Full Stack Development', 'AI/ML Integration', 'API Architecture', 'Cloud Solutions'].map((item) => (
                <li key={item} className="text-sm text-white/40">{item}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 flex flex-col justify-between items-end">
            <button 
              onClick={scrollToTop}
              className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all group"
            >
              <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
            </button>
            <div className="text-right">
              <p className="text-sm text-white/20 font-light">Handcrafted with precision</p>
              <p className="text-sm text-white/40 font-medium">© {currentYear} Anurag Kumar</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
