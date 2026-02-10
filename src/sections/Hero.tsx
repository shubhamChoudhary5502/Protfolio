import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline for entrance animations
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Animate greeting
      tl.fromTo(
        '.greeting',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      );

      // Animate name with character split effect
      tl.fromTo(
        nameRef.current,
        { y: 50, opacity: 0, rotateX: -45 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.8 },
        '-=0.3'
      );

      // Animate role with typewriter effect simulation
      tl.fromTo(
        roleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.4'
      );

      // Animate CTA buttons
      tl.fromTo(
        ctaRef.current?.children || [],
        { y: 20, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1 },
        '-=0.3'
      );

      // Animate social links
      tl.fromTo(
        socialsRef.current?.children || [],
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, stagger: 0.1 },
        '-=0.3'
      );

      // Floating animation for decorative elements
      gsap.to('.floating-element', {
        y: -15,
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // Background parallax on mouse move
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xPercent = (clientX / window.innerWidth - 0.5) * 2;
        const yPercent = (clientY / window.innerHeight - 0.5) * 2;

        gsap.to('.hero-bg', {
          x: xPercent * 20,
          y: yPercent * 20,
          duration: 1,
          ease: 'power2.out',
        });
      };

      window.addEventListener('mousemove', handleMouseMove);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="hero-bg absolute inset-0 scale-110">
          <img
            src="/hero-bg.jpg"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-void/60 via-void/40 to-void" />
        <div className="absolute inset-0 bg-gradient-to-r from-void/80 via-transparent to-void/80" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="floating-element absolute top-1/4 left-10 w-2 h-2 bg-cyan rounded-full opacity-60" />
        <div className="floating-element absolute top-1/3 right-20 w-3 h-3 bg-violet rounded-full opacity-40" style={{ animationDelay: '0.5s' }} />
        <div className="floating-element absolute bottom-1/3 left-1/4 w-1.5 h-1.5 bg-cyan rounded-full opacity-50" style={{ animationDelay: '1s' }} />
        <div className="floating-element absolute top-1/2 right-1/3 w-2 h-2 bg-violet/60 rounded-full" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding w-full max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center">
          {/* Greeting */}
          <p className="greeting text-cyan font-mono text-sm md:text-base mb-4 tracking-wider">
            &lt;Hello, World! /&gt;
          </p>

          {/* Name */}
          <h1
            ref={nameRef}
            className="heading-xl text-white mb-4 perspective-1000"
          >
            I&apos;m{' '}
            <span className="text-gradient">Shubham Kumar</span>
          </h1>

          {/* Role */}
          <p
            ref={roleRef}
            className="text-xl md:text-2xl lg:text-3xl text-gray-300 font-display font-medium mb-2"
          >
            Computer Science Engineer
          </p>

          {/* Tagline */}
          <p className="body-lg max-w-2xl mb-8 text-gray-400">
            Building intelligent systems & scalable applications.
            <br className="hidden sm:block" />
            Passionate about AI, full-stack development, and problem-solving.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              onClick={handleScrollToProjects}
              className="magnetic-btn group px-8 py-4 bg-cyan text-void font-display font-semibold rounded-full hover:shadow-glow-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              Explore My Work
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="magnetic-btn px-8 py-4 border border-white/20 text-white font-display font-semibold rounded-full hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>

          {/* Social Links */}
          <div ref={socialsRef} className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-white/10 text-gray-400 hover:text-cyan hover:border-cyan/50 hover:bg-cyan/10 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-white/10 text-gray-400 hover:text-cyan hover:border-cyan/50 hover:bg-cyan/10 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:sk2340537@gmail.com"
              className="p-3 rounded-full border border-white/10 text-gray-400 hover:text-cyan hover:border-cyan/50 hover:bg-cyan/10 transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 md:gap-16">
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-display font-bold text-cyan">8.87</p>
              <p className="text-xs md:text-sm text-gray-500 mt-1">CGPA</p>
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-display font-bold text-cyan">4+</p>
              <p className="text-xs md:text-sm text-gray-500 mt-1">Projects</p>
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-display font-bold text-cyan">150+</p>
              <p className="text-xs md:text-sm text-gray-500 mt-1">Users Reached</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent z-10" />
    </section>
  );
}
