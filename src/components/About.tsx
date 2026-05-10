import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-zinc-50 dark:bg-zinc-950/50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
          id="about-text"
        >
          <div className="text-primary font-display font-bold tracking-widest uppercase text-xs sm:text-sm">About Me</div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold">
            Merging Design Thinking with Technical Excellence
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            I'm a multidisciplinary developer and designer based in India, with a passion for building 
            digital products that are as functional as they are beautiful. My journey began at the 
            intersection of aesthetics and logic, leading me to master the art of UI/UX while 
            becoming proficient in modern web technologies.
          </p>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Whether it's architecting a complex React application or refining a typography system, 
            I bring a holistic approach to every project. I believe in clean code, accessible design, 
            and the power of small details.
          </p>
          
          <div className="grid grid-cols-2 gap-8 pt-6">
            <div>
              <div className="text-2xl sm:text-3xl font-display font-bold text-primary">3+</div>
              <div className="text-[10px] sm:text-sm opacity-60 uppercase font-semibold">Years Experience</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-display font-bold text-primary">20+</div>
              <div className="text-[10px] sm:text-sm opacity-60 uppercase font-semibold">Projects Completed</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
          id="about-visual"
        >
          <div className="bento-card p-8 sm:p-10 relative z-10">
            <div className="space-y-6">
              <div className="h-2 w-1/2 bg-primary/20 rounded-full" />
              <div className="h-2 w-3/4 bg-primary/10 rounded-full" />
              <div className="h-2 w-2/3 bg-primary/30 rounded-full" />
              <div className="pt-6 flex flex-wrap gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-center text-primary font-bold shadow-sm">
                    {i}
                  </div>
                ))}
              </div>
              <div className="pt-6 text-[10px] sm:text-xs font-mono opacity-40 leading-loose">
                // System Initialization... <br />
                // Loading assets... <br />
                // Soumyajit.run() <br />
                // UX_Logic = true
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 w-full h-full border border-primary/10 rounded-[2rem] -z-0" />
        </motion.div>
      </div>
    </section>
  );
}
