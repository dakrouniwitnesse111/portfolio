import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export default function Projects() {
  const projects = [
    {
      id: 1,
      name: "E-Commerce Platform",
      desc: "A fully responsive e-commerce web application featuring user authentication, product filtering, and dynamic cart logic.",
      tags: ["React", "Tailwind CSS", "Vite"],
      github: "https://github.com",
      demo: "https://vercel.com/shahd/project1",
      img: "https://images.unsplash.com/photo-1648134859177-66e35b61e106?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      id: 2,
      name: "3D Idea Organizer",
      desc: "Visualizing complex network data structures into an interactive 3D orb. Data import/export using comprehensive JSON logic.",
      tags: ["React", "Three.js", "Context API"],
      github: "https://github.com",
      demo: "https://vercel.com",
      img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop"
    },
    {
      id: 3,
      name: "Portfolio V1",
      desc: "My first portfolio built primarily with pure HTML, CSS, and vanilla JS, to demonstrate solid design fundamentals.",
      tags: ["HTML5", "CSS3", "JavaScript"],
      github: "https://github.com",
      demo: "https://github.io",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 cursor-default">
          {projects.map((project) => (
            <div key={project.id} className="group bg-white dark:bg-dark-card rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="relative overflow-hidden h-48">
                <img src={project.img} alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                 <div className="flex gap-3">
                  <a href={project.github} className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors">
                    <FaGithub size={20} />
                  </a>
                  <a href={project.demo} className="p-2 bg-primary-500/80 backdrop-blur-md rounded-full text-white hover:bg-primary-500 transition-colors">
                    <ExternalLink size={20} />
                  </a>
                 </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {project.name}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">
                  {project.desc}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-semibold bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
