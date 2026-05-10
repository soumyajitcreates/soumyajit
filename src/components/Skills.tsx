import { motion } from 'motion/react';
import { SKILLS } from '../constants';

export default function Skills() {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section id="skills" className="py-24 px-6 bg-zinc-50 dark:bg-zinc-950/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-primary font-display font-bold tracking-widest uppercase text-sm mb-4">Core Competencies</div>
          <h2 className="text-4xl md:text-5xl font-display font-bold">Tech & Creative Stack</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {categories.map((cat) => (
            <div key={cat} className="space-y-6">
              <h3 className="text-2xl font-bold border-l-4 border-primary pl-4">{cat}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILLS.filter(s => s.category === cat).map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="p-5 bento-card bento-card-hover flex items-center justify-between"
                  >
                    <span className="font-semibold text-sm tracking-tight">{skill.name}</span>
                    <div className="h-1.5 w-12 bg-primary/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-primary" 
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
