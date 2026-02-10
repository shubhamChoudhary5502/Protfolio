import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Brain, Cpu, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const quickFacts = [
  { icon: Code2, label: 'Languages', value: 'C, C++, Python, SQL' },
  { icon: Brain, label: 'Expertise', value: 'AI/ML, Full-Stack' },
  { icon: Cpu, label: 'Systems', value: 'Linux, DSA, OOPs' },
  { icon: Rocket, label: 'Passion', value: 'Building Products' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // Content animation
      gsap.fromTo(
        '.about-content',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      // Facts animation
      gsap.fromTo(
        '.fact-card',
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: '.facts-grid',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 section"
    >
      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <p className="about-content text-cyan font-mono text-sm mb-4 tracking-wider">
            /about
          </p>
          <h2
            ref={headingRef}
            className="heading-lg text-white"
          >
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column - Text */}
          <div className="space-y-6">
            <p className="about-content body-lg">
              I&apos;m a <span className="text-cyan font-semibold">Computer Science student</span> at 
              JSS Science and Technology University (JSSSTU) with a strong passion for building 
              intelligent systems and scalable applications.
            </p>
            
            <p className="about-content body-md">
              My journey in tech started with a curiosity about how things work under the hood. 
              Today, I specialize in <span className="text-white">full-stack development</span>, 
              <span className="text-white"> AI/ML</span>, and 
              <span className="text-white"> systems programming</span>. I love tackling complex 
              problems and turning ideas into reality through code.
            </p>
            
            <p className="about-content body-md">
              From implementing pathfinding algorithms in C++ to building AI-powered platforms 
              that help students prepare for placements, I&apos;m always eager to learn and create 
              impactful solutions.
            </p>

            <div className="about-content flex flex-wrap gap-3 pt-4">
              {['Problem Solver', 'Team Player', 'Quick Learner', 'Detail Oriented'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:border-cyan/30 hover:text-cyan transition-all duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column - Quick Facts */}
          <div className="facts-grid grid grid-cols-2 gap-4">
            {quickFacts.map((fact, index) => (
              <div
                key={fact.label}
                className="fact-card group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan/30 hover:bg-cyan/5 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <fact.icon className="w-8 h-8 text-cyan mb-4 group-hover:scale-110 transition-transform" />
                <p className="text-sm text-gray-500 mb-1">{fact.label}</p>
                <p className="text-white font-display font-semibold">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="mt-20 text-center">
          <blockquote className="relative inline-block">
            <span className="absolute -top-8 -left-8 text-6xl text-cyan/20 font-serif">&ldquo;</span>
            <p className="text-xl md:text-2xl font-display text-gray-300 italic max-w-3xl mx-auto">
              The best way to predict the future is to create it.
            </p>
            <span className="absolute -bottom-8 -right-8 text-6xl text-cyan/20 font-serif">&rdquo;</span>
          </blockquote>
          <p className="mt-6 text-gray-500 font-mono text-sm">— Peter Drucker</p>
        </div>
      </div>
    </section>
  );
}
