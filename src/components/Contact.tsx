import { motion } from 'motion/react';
import { Mail, Send, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto text-center mb-16">
        <div className="text-primary font-display font-bold tracking-widest uppercase text-xs sm:text-sm mb-4">Get In Touch</div>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold mb-6 text-balance">Let's build something <br />extraordinary.</h2>
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400">
          Currently taking on freelance projects and new creative opportunities.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="glass-card p-6 sm:p-8 md:p-12 rounded-[2rem] space-y-8"
        >
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold">Contact Info</h3>
            <p className="text-sm text-gray-500">I usually respond within 24 hours.</p>
          </div>

          <div className="space-y-6">
            <a href="mailto:soumyajitcreates09@gmail.com" className="flex items-center space-x-4 group">
              <div className="p-3 sm:p-4 bg-primary/10 text-primary rounded-2xl group-hover:bg-primary group-hover:text-white transition-all shrink-0">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] opacity-50 font-bold uppercase tracking-tight">Email Me</div>
                <div className="text-sm sm:text-lg font-medium truncate">soumyajitcreates09@gmail.com</div>
              </div>
            </a>

            <div className="pt-4 sm:pt-8 space-y-4">
              <div className="text-[10px] opacity-50 font-bold uppercase tracking-tight">Follow Me</div>
              <div className="flex space-x-4">
                {[
                  { icon: Instagram, href: "https://www.instagram.com/soumyajitcreates/#" }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5 }}
                    className="p-4 bento-card hover:bg-primary hover:text-white transition-all"
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
           initial={{ opacity: 0, x: 20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="space-y-4 sm:space-y-6"
           id="contact-form"
           onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-2">
              <label className="text-[10px] sm:text-xs font-bold uppercase tracking-tight opacity-50">Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                className="w-full px-5 py-3 sm:px-6 sm:py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-white/5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm sm:text-base" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] sm:text-xs font-bold uppercase tracking-tight opacity-50">Email</label>
              <input 
                type="email" 
                placeholder="john@example.com"
                className="w-full px-5 py-3 sm:px-6 sm:py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-white/5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm sm:text-base" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] sm:text-xs font-bold uppercase tracking-tight opacity-50">Message</label>
            <textarea 
              rows={5} 
              placeholder="Tell me about your project..."
              className="w-full px-5 py-3 sm:px-6 sm:py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-white/5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none text-sm sm:text-base" 
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 sm:py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center space-x-2 shadow-xl shadow-primary/20 text-sm sm:text-base"
          >
            <span>Send Message</span>
            <Send size={18} />
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
