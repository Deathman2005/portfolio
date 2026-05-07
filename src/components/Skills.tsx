"use client";

import { motion } from "framer-motion";

const ROW_1 = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Node.js", "Supabase", "REST APIs"
];

const ROW_2 = [
  "Scikit-Learn", "Python", "Data Visualization", "Component Design", "Responsive UI", "Performance Optimization"
];

// Duplicate the arrays multiple times so the marquee is long enough to loop seamlessly
const INFINITE_ROW_1 = [...ROW_1, ...ROW_1, ...ROW_1, ...ROW_1];
const INFINITE_ROW_2 = [...ROW_2, ...ROW_2, ...ROW_2, ...ROW_2];

const DETAILED_SKILLS = [
  {
    category: "Programming Languages",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "SQL"],
    glowColor: "rgba(59, 130, 246, 0.15)", // Electric Blue
    borderColor: "rgba(59, 130, 246, 0.3)",
    textColor: "rgb(96, 165, 250)",
  },
  {
    category: "Front-End Development",
    skills: ["HTML", "CSS", "React.js", "Next.js", "Tailwind CSS", "Framer Motion"],
    glowColor: "rgba(225, 29, 72, 0.15)", // Neon Rose
    borderColor: "rgba(225, 29, 72, 0.3)",
    textColor: "rgb(251, 113, 133)",
  },
  {
    category: "Back-End Development",
    skills: ["Node.js", "Express.js", "REST APIs", "Mongoose"],
    glowColor: "rgba(16, 185, 129, 0.15)", // Emerald
    borderColor: "rgba(16, 185, 129, 0.3)",
    textColor: "rgb(52, 211, 153)",
  },
  {
    category: "Databases",
    skills: ["MongoDB", "NoSQL", "SQL", "DBMS"],
    glowColor: "rgba(139, 92, 246, 0.15)", // Deep Purple
    borderColor: "rgba(139, 92, 246, 0.3)",
    textColor: "rgb(167, 139, 250)",
  },
  {
    category: "AI & Emerging Tech",
    skills: ["Generative AI Tools", "Prompt Engineering", "AI & ML"],
    glowColor: "rgba(6, 182, 212, 0.15)", // Cyberpunk Cyan
    borderColor: "rgba(6, 182, 212, 0.3)",
    textColor: "rgb(34, 211, 238)",
  },
  {
    category: "Relevant Coursework",
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming", "Operating Systems", "Computer Networks", "System Design"],
    glowColor: "rgba(245, 158, 11, 0.15)", // Sunset Amber
    borderColor: "rgba(245, 158, 11, 0.3)",
    textColor: "rgb(251, 191, 36)",
  },
  {
    category: "Developer Tools",
    skills: ["VS Code", "IntelliJ IDEA", "Git", "GitHub", "Postman", "Swagger", "MongoDB Compass", "Netlify"],
    glowColor: "rgba(148, 163, 184, 0.15)", // Slate Silver
    borderColor: "rgba(148, 163, 184, 0.3)",
    textColor: "rgb(203, 213, 225)",
  },
];

// Stacking Card Component
const StackingCard = ({ item, index, total }: { item: any; index: number; total: number }) => {
  // We use top offset to create a staggered card stack effect if desired,
  // or they can all stick to the exact same top value to perfectly cover each other.
  // Here we offset each card slightly down so it looks like a physical stack.
  const topOffset = 100 + index * 12;

  return (
    <div 
      className="sticky w-full flex justify-center"
      style={{ 
        top: `${topOffset}px`, 
        zIndex: index + 1,
        // The bottom margin determines how long you scroll before the next card comes up
        marginBottom: index === total - 1 ? '0' : '40vh' 
      }}
    >
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl border rounded-3xl p-8 md:p-12 backdrop-blur-sm"
        style={{
          borderColor: item.borderColor,
          boxShadow: `0 0 80px ${item.glowColor}, 0 20px 40px rgba(0,0,0,0.8)`,
          background: `radial-gradient(circle at top left, ${item.glowColor}, transparent 60%), #0a0a0a`
        }}
      >
        <h3 
          className="text-xl md:text-2xl font-medium uppercase tracking-widest mb-8"
          style={{ color: item.textColor }}
        >
          {item.category}
        </h3>
        <div className="flex flex-wrap gap-3 md:gap-4">
          {item.skills.map((skill: string, sIdx: number) => (
            <span 
              key={sIdx} 
              className="px-4 py-2 md:px-6 md:py-3 rounded-full bg-white/[0.03] border border-white/10 text-white/90 text-sm md:text-base font-light shadow-sm transition-colors hover:bg-white/[0.08]"
              style={{
                borderColor: item.borderColor
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default function Skills() {
  return (
    <section className="bg-[#0a0a0a] relative z-20 flex flex-col pt-32 pb-32">
      
      {/* Marquee Section */}
      <div className="relative overflow-hidden flex flex-col justify-center min-h-[40vh] md:min-h-[50vh] mb-32">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a] z-10 pointer-events-none" />
        
        <div className="flex flex-col gap-6 md:gap-12 group relative z-0 -rotate-2 scale-110">
          
          {/* Row 1 */}
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] transition-opacity duration-700 opacity-20 group-hover:opacity-100">
            {INFINITE_ROW_1.map((skill, idx) => (
              <div key={idx} className="flex items-center">
                <span className="text-6xl md:text-8xl lg:text-[9rem] font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 uppercase tracking-tighter whitespace-nowrap px-6 md:px-12 transition-all duration-300 hover:text-white cursor-default">
                  {skill}
                </span>
                <span className="text-3xl md:text-5xl text-white/10">•</span>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused] transition-opacity duration-700 opacity-20 group-hover:opacity-100">
            {INFINITE_ROW_2.map((skill, idx) => (
              <div key={idx} className="flex items-center">
                <span className="text-6xl md:text-8xl lg:text-[9rem] font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 uppercase tracking-tighter whitespace-nowrap px-6 md:px-12 transition-all duration-300 hover:text-white cursor-default">
                  {skill}
                </span>
                <span className="text-3xl md:text-5xl text-white/10">•</span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Detailed Skills Section (Stacking Cards) */}
      <div className="px-6 md:px-20 w-full relative">
        <div className="flex flex-col">
          {DETAILED_SKILLS.map((item, idx) => (
            <StackingCard 
              key={idx} 
              item={item} 
              index={idx} 
              total={DETAILED_SKILLS.length} 
            />
          ))}
        </div>
      </div>

    </section>
  );
}
