import { motion } from 'motion/react';
import { MousePointer2, ArrowRight } from 'lucide-react';
import { SKILLS } from '../constants';

export default function Hero() {
  return (
    <section 
      id="hero"
      className="pt-24 pb-12 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-4 auto-rows-auto md:auto-rows-[120px]">
          
          {/* Main Intro Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="md:col-span-8 md:row-span-4 bento-card p-8 sm:p-10 flex flex-col justify-center relative overflow-hidden group"
            id="hero-intro-card"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-colors" />
            <span className="text-primary font-mono text-[10px] sm:text-xs mb-4 sm:mb-6 tracking-widest uppercase">// WEB DEVELOPER & UI/UX Specialist</span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight tracking-tighter mb-4 sm:mb-6">
              Soumyajit<br/>
              <span className="text-gradient">Hazra</span>
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-md text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
              Crafting immersive digital experiences through clean code and intentional design logic.
            </p>
            <div className="flex gap-4">
              <a href="#projects" className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-full font-bold text-xs sm:text-sm">
                <span>View Works</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>

          {/* Profile Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 md:row-span-5 bento-card overflow-hidden group relative min-h-[300px] md:min-h-0"
            id="hero-image-card"
          >
            <img 
              src="https://lh3.googleusercontent.com/d/1tX5Qcilk0rhsaOP_aR5OXypJzPoe5fWL" 
              alt="Soumyajit Hazra" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] mb-1 opacity-80">Based in India</p>
              <p className="text-lg sm:text-xl font-display font-bold">Available for Hire</p>
            </div>
          </motion.div>

          {/* UI/UX Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-4 md:row-span-3 bento-card p-6 sm:p-8 flex flex-col justify-between hover:bg-zinc-100 dark:hover:bg-zinc-900/50"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary text-white rounded-2xl flex items-center justify-center font-bold text-lg sm:text-xl shadow-lg shadow-primary/20">UI</div>
            <div className="mt-4 md:mt-0">
              <h3 className="text-xl sm:text-2xl font-bold mb-2">Designer</h3>
              <p className="text-xs sm:text-sm text-gray-500 italic">User-centric research and high-fidelity prototyping.</p>
            </div>
          </motion.div>

          {/* Tech Stack Mini Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-4 md:row-span-2 bg-primary dark:bg-accent rounded-[2rem] p-6 flex flex-col justify-between overflow-hidden relative min-h-[120px] md:min-h-0"
          >
            <div className="flex gap-2 flex-wrap mb-4">
              {SKILLS.slice(0, 4).map(skill => (
                <span key={skill.name} className="px-2 py-1 bg-white/20 rounded-lg text-[8px] font-mono text-white whitespace-nowrap">
                  {skill.name.toUpperCase()}
                </span>
              ))}
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-none">Modern Tech Stack</h3>
          </motion.div>

          {/* Quick Contact Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="md:col-span-4 md:row-span-2 bento-card p-6 flex items-center justify-between group cursor-pointer bento-card-hover"
            onClick={() => window.location.href = '#contact'}
          >
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Let's Connect</span>
              <span className="text-xs sm:text-sm md:text-base font-bold truncate max-w-[150px] sm:max-w-none">soumyajitcreates09@gmail.com</span>
            </div>
            <div className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-45 shrink-0">
              <MousePointer2 size={16} />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
