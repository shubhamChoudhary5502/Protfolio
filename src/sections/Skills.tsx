import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    name: 'Languages',
    skills: ['C', 'C++', 'Python', 'SQL', 'JavaScript'],
    color: 'cyan',
  },
  {
    name: 'Web Development',
    skills: ['Next.js', 'React.js', 'HTML', 'CSS', 'Tailwind CSS'],
    color: 'violet',
  },
  {
    name: 'Backend & APIs',
    skills: ['Express.js', 'Node.js', 'RESTful APIs', 'Flask', 'tRPC'],
    color: 'cyan',
  },
  {
    name: 'Databases',
    skills: ['MySQL', 'MongoDB'],
    color: 'violet',
  },
  {
    name: 'Core Areas',
    skills: ['Git', 'DSA', 'OOPs', 'System Design', 'AI-ML', 'Computer Networks'],
    color: 'cyan',
  },
  {
    name: 'Systems',
    skills: ['Linux', 'OS Fundamentals', 'Multithreading', 'Memory Management'],
    color: 'violet',
  },
];

const proficiencyData = [
  { skill: 'C/C++', level: 90 },
  { skill: 'Python', level: 85 },
  { skill: 'React/Next.js', level: 88 },
  { skill: 'Node.js', level: 82 },
  { skill: 'AI/ML', level: 75 },
  { skill: 'System Design', level: 70 },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.skills-header',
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

      // Category cards animation
      gsap.fromTo(
        '.skill-category',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 80%',
          },
        }
      );

      // Progress bars animation
      gsap.fromTo(
        '.progress-bar',
        { width: '0%' },
        {
          width: (_i, el) => el.dataset.level + '%',
          duration: 1,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.proficiency-section',
            start: 'top 80%',
          },
        }
      );

      // Floating animation for skill tags
      gsap.to('.skill-tag', {
        y: -5,
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: {
          each: 0.1,
          from: 'random',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 md:py-32 section"
    >
      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="skills-header mb-16">
          <p className="text-cyan font-mono text-sm mb-4 tracking-wider">
            /skills
          </p>
          <h2 className="heading-lg text-white mb-4">
            Technical <span className="text-gradient">Expertise</span>
          </h2>
          <p className="body-md max-w-2xl">
            A comprehensive toolkit built through hands-on project experience, 
            coursework, and continuous learning.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              className="skill-category group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan/30 hover:bg-cyan/5 transition-all duration-300"
            >
              <h3 className="text-lg font-display font-semibold text-white mb-4 group-hover:text-cyan transition-colors">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    className="skill-tag px-3 py-1.5 text-sm bg-void border border-white/10 rounded-lg text-gray-300 hover:border-cyan/50 hover:text-cyan transition-all duration-300 cursor-default"
                    style={{ animationDelay: `${skillIndex * 50}ms` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency Section */}
        <div className="proficiency-section">
          <h3 className="heading-md text-white mb-8 text-center">
            Skill <span className="text-gradient">Proficiency</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {proficiencyData.map((item) => (
              <div key={item.skill} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-medium">{item.skill}</span>
                  <span className="text-cyan font-mono text-sm">{item.level}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="progress-bar h-full bg-gradient-to-r from-cyan to-violet rounded-full"
                    data-level={item.level}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-cyan/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-violet/5 rounded-full blur-[100px] pointer-events-none" />
      </div>
    </section>
  );
}
