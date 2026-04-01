import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-primary-50 to-white dark:from-dark-bg dark:to-dark-card transition-colors"></div>
      
      {/* Decorative Blob */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob dark:opacity-20 hidden md:block"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 dark:opacity-20 hidden md:block"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <span className="inline-block py-1 px-3 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium text-sm mb-6 border border-primary-200 dark:border-primary-800">
          Hello World, I'm
        </span>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
          <span className="block text-slate-900 dark:text-white">Shahd Dakrony</span>
          <span className="block text-primary-600 dark:text-primary-400 mt-2 text-4xl md:text-6xl">IT Student & Web Developer</span>
        </h1>
        
        <p className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          Passionate 2nd-year student at WE Applied Technology Schools. 
          I build beautiful, responsive web applications perfectly bridging design and engineering.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#projects" className="group flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full transition-all shadow-lg hover:shadow-primary-500/25 font-medium">
            View My Projects
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#contact" className="group flex items-center gap-2 bg-white dark:bg-dark-card text-slate-800 dark:text-slate-200 px-8 py-3 rounded-full border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-all font-medium">
            Hire Me
            <Download size={18} className="text-slate-400" />
          </a>
        </div>
      </div>
    </section>
  );
}
