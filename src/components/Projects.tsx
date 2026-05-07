"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    title: "Stock Prediction Platform",
    category: "React, scikit-learn, ARIMA, KNN, SVM",
    description: "Developed a stock market prediction platform using machine learning models to analyze historical market data and generate market insights.",
    link: "https://main-stock.onrender.com/"
  },
  {
    title: "Fingenius",
    category: "Next.js, Tailwind CSS, Firebase, Groq AI",
    description: "AI-powered personal finance platform featuring automated tax analysis, interactive dashboards, and LLM-based document parsing for personalized wealth insights.",
    link: "https://fingenius.entrext.com/"
  },
  {
    title: "RedBus Clone",
    category: "ReactJS, Tailwind CSS, REST API",
    description: "Built a RedBus-inspired frontend with modular components, fetching live Bus/Train data via REST API. Designed clean UX focused on layout and styling.",
    link: "https://redbusv2.netlify.app/"
  },
  {
    title: "Razorpay Clone",
    category: "Tailwind CSS, HTML",
    description: "Recreated Razorpay's clean, professional layout using utility-first CSS for scalable and maintainable UI.",
    link: "https://demorazorpay.netlify.app/"
  },
  {
    title: "IXIGO Clone",
    category: "HTML, CSS",
    description: "Built a static clone of the Ixigo homepage focusing on pixel-perfect styling, spacing, and typography to match the original design.",
    link: "https://ixigoproject.netlify.app/"
  },
  {
    title: "PluggedIn Sonic",
    category: "React, Tailwind CSS, Framer Motion",
    description: "Built a static web project incorporating Framer Motion for smooth animations, interactive motion effects, and responsive design.",
    link: "https://pluggedinsonic.netlify.app/"
  },
  {
    title: "Krishi Officer",
    category: "React, Tailwind, Framer Motion, Google AI",
    description: "Web-based platform assisting farmers with crop guidance, integrating Google AI for smart, real-time recommendations and query-based support.",
    link: "https://digitalkrishiofficer.netlify.app/"
  },
  {
    title: "Train Ticket Booking System",
    category: "Java, OOP Concepts",
    description: "Console-based system with user authentication, dynamic fare calculation, UPI payment simulation, and PNR generation using core OOP principles.",
    link: "#"
  }
];

export default function Projects() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Use calc to perfectly align the end of the track with the right edge of the viewport
  const x = useTransform(scrollYProgress, [0, 1], ["calc(0% + 0vw)", "calc(-100% + 100vw)"]);

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-[#0a0a0a] z-20">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        
        {/* Absolute Title that stays while scrolling horizontal */}
        <div className="absolute top-24 left-6 md:left-20 z-10 pointer-events-none">
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-6">
            Selected <span className="font-medium text-white/50">Works</span>
          </h2>
          <div className="h-[1px] w-[50vw] bg-white/10" />
        </div>

        {/* Horizontal scroll track */}
        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-20 pt-32 w-max">
          {PROJECTS.map((project, i) => (
            <div 
              key={i} 
              className="group relative w-[80vw] md:w-[32vw] h-[50vh] md:h-[50vh] flex-shrink-0 rounded-3xl overflow-hidden bg-neutral-950/40 backdrop-blur-md border border-white/5 p-8 md:p-10 transition-all duration-700 hover:bg-neutral-900/60 hover:border-[#00A5C2]/30 flex flex-col justify-between hover:shadow-[0_0_40px_-15px_rgba(0,165,194,0.2)]"
            >
              {/* Premium hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#00A5C2]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl" />
              
              {/* Top edge glass highlight */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 group-hover:via-[#00A5C2]/50 to-transparent transition-colors duration-700" />
              
              <div className="relative z-10 flex flex-col h-full gap-12">
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-4 md:mb-6">
                    {project.category}
                  </p>
                  <h3 className="text-3xl md:text-5xl font-medium text-white mb-4 md:mb-6 pr-16">
                    {project.title}
                  </h3>
                  <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-xl">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Top Right Link / Icon */}
              <div className="absolute top-8 right-8 md:top-10 md:right-10 z-20">
                {project.link !== "#" ? (
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white/70 hover:bg-[#00A5C2] hover:text-white hover:border-transparent transition-all duration-300 group-hover:scale-110 shadow-lg"
                    title="View Project"
                  >
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ) : (
                  <div className="flex items-center justify-center px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-[10px] md:text-xs font-medium tracking-wider uppercase">
                    Soon
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Outro Text Card */}
          <div className="group relative w-[80vw] md:w-[32vw] h-[50vh] md:h-[50vh] flex-shrink-0 flex flex-col justify-center items-center">
            <h3 className="text-5xl md:text-7xl lg:text-8xl font-light text-white/30 tracking-tighter text-center leading-tight transition-colors duration-700 group-hover:text-white/50">
              Let's build <br />
              <span className="font-medium text-white">together.</span>
            </h3>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
