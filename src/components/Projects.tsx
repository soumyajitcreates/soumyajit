import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../constants';

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="text-primary font-display font-bold tracking-widest uppercase text-sm mb-4">Selected Work</div>
            <h2 className="text-4xl md:text-6xl font-display font-bold">Showcasing <br />Creative Dev</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 max-w-sm">
            A curated list of projects that push the boundaries of interface design and performance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -12 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bento-card bento-card-hover overflow-hidden flex flex-col"
              id={`project-card-${project.id}`}
            >
              <div className="aspect-video relative overflow-hidden">
                <motion.img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                  <button className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform">
                    <ExternalLink size={18} />
                  </button>
                  <button className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform">
                    <Github size={18} />
                  </button>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] uppercase tracking-wider font-mono font-bold px-2 py-1 bg-primary/10 text-primary rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
