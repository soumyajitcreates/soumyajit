import { Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';

interface ThemeToggleProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  id?: string;
}

export default function ThemeToggle({ darkMode, setDarkMode, id = "theme-toggle-btn" }: ThemeToggleProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-full glass-card hover:bg-gray-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
      aria-label="Toggle Theme"
      id={id}
    >
      {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-700" />}
    </motion.button>
  );
}
