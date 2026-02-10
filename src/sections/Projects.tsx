import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, ArrowRight, Sparkles, MapPin, Video, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'Placement Buddy',
    subtitle: 'AI-powered Placement Preparation Platform',
    description: 'An intelligent platform featuring AI-based proctoring, mock interviews, and aptitude tests. Integrated Gemini API for real-time DSA guidance and interview feedback using NLP/ML.',
    image: '/project-placement.jpg',
    tech: ['YOLO', 'OpenCV', 'React', 'Flask', 'Google Gemini API'],
    stats: [
      { label: 'Users', value: '150+' },
      { label: 'Score Boost', value: '30%' },
      { label: 'Completion', value: '45%' },
    ],
    links: {
      demo: '#',
      github: '#',
    },
    icon: Sparkles,
    color: 'from-cyan/20 to-violet/20',
  },
  {
    id: 2,
    title: 'ConfabAI',
    subtitle: 'SaaS AI Agent Meeting Platform',
    description: 'Live AI-assisted video meetings where agents actively participate using OpenAI Realtime API. Features post-call automation with ASR transcripts, topic-wise summaries, and vector search.',
    image: '/project-confab.jpg',
    tech: ['Next.js', 'tRPC', 'Stream Video', 'OpenAI Realtime'],
    stats: [
      { label: 'Real-time', value: 'AI' },
      { label: 'Transcripts', value: 'ASR' },
      { label: 'Search', value: 'Vector' },
    ],
    links: {
      demo: '#',
      github: '#',
    },
    icon: Video,
    color: 'from-violet/20 to-cyan/20',
  },
  {
    id: 3,
    title: 'Route Planning',
    subtitle: 'A* Pathfinding in C++',
    description: 'Implemented A* search algorithm for shortest-path computation using graph data structures. Built with CMake on Linux, featuring external IO2D library for interactive map visualization.',
    image: '/project-route.jpg',
    tech: ['C++', 'CMake', 'Linux', 'IO2D', 'OpenStreetMap'],
    stats: [
      { label: 'Algorithm', value: 'A*' },
      { label: 'Build', value: 'CMake' },
      { label: 'Platform', value: 'Linux' },
    ],
    links: {
      demo: '#',
      github: '#',
    },
    icon: MapPin,
    color: 'from-cyan/20 to-blue/20',
  },
  {
    id: 4,
    title: 'HackElite Portal',
    subtitle: 'Hackathon Management Platform',
    description: 'A fully responsive hackathon website for registrations, schedules, and live updates. Built with React and Tailwind CSS, achieving 95+ Lighthouse scores across all metrics.',
    image: '/project-hackelite.jpg',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    stats: [
      { label: 'Lighthouse', value: '95+' },
      { label: 'Participants', value: '200+' },
      { label: 'Responsive', value: '100%' },
    ],
    links: {
      demo: '#',
      github: '#',
    },
    icon: Calendar,
    color: 'from-purple/20 to-pink/20',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.projects-header',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Project cards animation
      gsap.fromTo(
        '.project-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 md:py-32 section"
    >
      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="projects-header mb-16">
          <p className="text-cyan font-mono text-sm mb-4 tracking-wider">
            /projects
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="heading-lg text-white">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="body-md max-w-md">
              A collection of my best work, showcasing my skills in full-stack development, 
              AI/ML, and systems programming.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card group relative"
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-void-light border border-white/10 hover:border-cyan/30 transition-all duration-500">
                {/* Image */}
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-transparent" />
                  
                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 p-2 rounded-xl bg-cyan/20 backdrop-blur-sm border border-cyan/30">
                    <project.icon className="w-5 h-5 text-cyan" />
                  </div>

                  {/* Stats Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                    {project.stats.map((stat) => (
                      <div key={stat.label} className="text-center">
                        <p className="text-lg font-display font-bold text-white">{stat.value}</p>
                        <p className="text-xs text-gray-400">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold text-white mb-1 group-hover:text-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-cyan mb-3">{project.subtitle}</p>
                  <p className="body-md mb-4 line-clamp-2">{project.description}</p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-mono bg-white/5 border border-white/10 rounded-full text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4">
                    <a
                      href={project.links.demo}
                      className="flex items-center gap-2 text-sm text-cyan hover:text-cyan-light transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                    <a
                      href={project.links.github}
                      className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Source Code
                    </a>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div
                  className={`absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none ${
                    activeProject === project.id ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    boxShadow: 'inset 0 0 30px rgba(0, 240, 255, 0.1)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/5 hover:border-cyan/30 transition-all duration-300 group"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
