export default function Footer() {
  return (
    <footer className="py-12 border-t border-zinc-200 dark:border-zinc-900 mt-12 mb-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500">
        <div>© {new Date().getFullYear()} SOUMYAJIT HAZRA</div>
        
        <div className="flex space-x-12">
          <a 
            href="https://www.instagram.com/soumyajitcreates/#" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-primary transition-colors"
          >
            INSTAGRAM
          </a>
        </div>
      </div>
    </footer>
  );
}
