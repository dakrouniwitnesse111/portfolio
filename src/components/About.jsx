import { Code2, MonitorPlay, Server } from 'lucide-react';

export default function About() {
  const skills = [
    { title: 'Frontend Magic', icon: <MonitorPlay className="w-8 h-8 text-primary-500" />, desc: 'HTML5, CSS3, JavaScript, React.js & Tailwind CSS for pixel-perfect UIs.' },
    { title: 'Clean Logic', icon: <Code2 className="w-8 h-8 text-green-500" />, desc: 'Applying clean architecture, solid naming conventions, and modern ES6+ features.' },
    { title: 'Tools & Workflows', icon: <Server className="w-8 h-8 text-purple-500" />, desc: 'Git, GitHub, VS Code, and Vite for lightning-quick build times.' },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-dark-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Bio Side */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Designing the future, one line of code at a time.
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
              As a 2nd-year IT student at WE Applied Technology Schools, I'm constantly learning 
              and pushing the boundaries of what I can build. I love solving complex technical challenges 
              and creating seamless user experiences.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
              When I'm not coding, I'm designing, planning new projects, and learning about the latest 
              web development trends. My goal is to build accessible, visually stunning websites 
              that leave a lasting impact.
            </p>
          </div>

          {/* Cards Side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={index} 
                className={`${index === 2 ? 'sm:col-span-2' : ''} p-6 bg-slate-50 dark:bg-dark-card rounded-2xl border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all hover:scale-[1.02]`}
              >
                <div className="mb-4 bg-white dark:bg-slate-800 w-14 h-14 rounded-xl flex items-center justify-center shadow-sm">
                  {skill.icon}
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{skill.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
