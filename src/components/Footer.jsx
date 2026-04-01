import { ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-50 dark:bg-dark-card border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="md:flex md:items-center md:justify-between grid grid-cols-1 gap-8 text-center md:text-left">
          
          <div className="flex justify-center md:justify-start space-x-6">
            <a href="https://github.com" className="text-slate-400 hover:text-primary-500 transition-colors">
              <span className="sr-only">GitHub</span>
              <FaGithub size={24} />
            </a>
            <a href="https://linkedin.com" className="text-slate-400 hover:text-primary-500 transition-colors">
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin size={24} />
            </a>
            <a href="https://twitter.com" className="text-slate-400 hover:text-primary-500 transition-colors">
              <span className="sr-only">Twitter</span>
              <FaTwitter size={24} />
            </a>
          </div>

          <div className="mt-8 md:mt-0 order-1 md:order-none">
            <p className="text-base text-slate-500 dark:text-slate-400">
              &copy; {currentYear} Shahd Dakrouni. Special project for WE Applied Technology Schools.
            </p>
          </div>

          <div className="absolute right-6 bottom-6 md:relative md:right-auto md:bottom-auto">
             <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-primary-100 text-primary-600 hover:bg-primary-200 dark:bg-primary-900/30 dark:text-primary-400 dark:hover:bg-primary-900/50 transition-colors shadow-sm cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
