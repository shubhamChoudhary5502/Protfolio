import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Trophy, Calendar, Target, Lightbulb, Handshake } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: 1,
    role: 'Core Advisor',
    organization: 'Linux Campus Club, JSSSTU',
    period: 'July 2023 – Present',
    description: 'Leading technical workshops and coordinating Linux-based projects. Mentoring peers and promoting open-source culture on campus.',
    icon: Users,
    achievements: [
      'Organized 10+ technical workshops',
      'Mentored 50+ students in Linux',
      'Promoted open-source contributions',
    ],
    color: 'cyan',
  },
  {
    id: 2,
    role: 'Core Team Member',
    organization: 'HackElite\'24 (National Hackathon)',
    period: 'Dec 2024',
    description: 'Managed end-to-end logistics, promotions, and judging workflows for a national-level hackathon with 200+ participants.',
    icon: Trophy,
    achievements: [
      '200+ participants nationwide',
      'Coordinated judging workflow',
      'Managed event logistics',
    ],
    color: 'violet',
  },
];

const leadershipTraits = [
  { icon: Target, label: 'Goal Oriented', description: 'Focused on achieving objectives' },
  { icon: Lightbulb, label: 'Innovative', description: 'Creative problem-solving approach' },
  { icon: Handshake, label: 'Collaborative', description: 'Strong team player' },
  { icon: Calendar, label: 'Organized', description: 'Efficient time management' },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.experience-header',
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

      // Experience cards animation
      gsap.fromTo(
        '.experience-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.experiences-grid',
            start: 'top 80%',
          },
        }
      );

      // Traits animation
      gsap.fromTo(
        '.trait-card',
        { y: 30, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: '.traits-grid',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 md:py-32 section"
    >
      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="experience-header mb-16">
          <p className="text-cyan font-mono text-sm mb-4 tracking-wider">
            /experience
          </p>
          <h2 className="heading-lg text-white mb-4">
            Extracurricular <span className="text-gradient">Activities</span>
          </h2>
          <p className="body-md max-w-2xl">
            Beyond academics, I actively contribute to the tech community through leadership 
            roles and event organization.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="experiences-grid grid lg:grid-cols-2 gap-6 mb-20">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="experience-card group p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan/30 hover:bg-cyan/5 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className={`p-3 rounded-xl bg-${exp.color}/10 border border-${exp.color}/30`}>
                  <exp.icon className={`w-6 h-6 text-${exp.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-cyan transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-gray-400">{exp.organization}</p>
                  <p className="text-sm text-cyan font-mono mt-1">{exp.period}</p>
                </div>
              </div>

              {/* Description */}
              <p className="body-md mb-6">{exp.description}</p>

              {/* Achievements */}
              <div className="space-y-2">
                <p className="text-sm text-gray-500 font-medium mb-3">Key Contributions:</p>
                {exp.achievements.map((achievement) => (
                  <div
                    key={achievement}
                    className="flex items-center gap-2 text-sm text-gray-300"
                  >
                    <span className="w-1.5 h-1.5 bg-cyan rounded-full" />
                    {achievement}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Leadership Traits */}
        <div className="traits-section">
          <h3 className="heading-md text-white mb-8 text-center">
            Leadership <span className="text-gradient">Qualities</span>
          </h3>
          
          <div className="traits-grid grid grid-cols-2 md:grid-cols-4 gap-4">
            {leadershipTraits.map((trait) => (
              <div
                key={trait.label}
                className="trait-card p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan/30 hover:bg-cyan/5 transition-all duration-300 text-center group"
              >
                <trait.icon className="w-8 h-8 text-cyan mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p className="text-white font-display font-semibold mb-1">{trait.label}</p>
                <p className="text-xs text-gray-500">{trait.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
