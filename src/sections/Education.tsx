import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, School, Award, BookOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const educationData = [
  {
    id: 1,
    degree: 'B.E. in Computer Science and Engineering',
    institution: 'JSS Science and Technology University (JSSSTU)',
    location: 'Mysore, India',
    period: '2022 – 2026',
    score: '8.87/10',
    scoreLabel: 'CGPA',
    icon: GraduationCap,
    highlights: ['Data Structures & Algorithms', 'Operating Systems', 'Computer Networks', 'Database Management', 'Machine Learning'],
    color: 'cyan',
  },
  {
    id: 2,
    degree: 'Senior Secondary (Class XII)',
    institution: 'Eklavya Central School',
    location: 'Saharsa, Bihar, India',
    period: '2019 – 2021',
    score: '81.4%',
    scoreLabel: 'Percentage',
    icon: School,
    highlights: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
    color: 'violet',
  },
];

const achievements = [
  { icon: Award, label: 'Academic Excellence', value: '8.87 CGPA' },
  { icon: BookOpen, label: 'Coursework', value: '15+ CS Courses' },
  { icon: GraduationCap, label: 'Expected Graduation', value: '2026' },
];

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.education-header',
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

      // Timeline animation
      gsap.fromTo(
        '.education-card',
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.education-timeline',
            start: 'top 80%',
          },
        }
      );

      // Achievements animation
      gsap.fromTo(
        '.achievement-card',
        { y: 30, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: '.achievements-grid',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-24 md:py-32 section"
    >
      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="education-header mb-16">
          <p className="text-cyan font-mono text-sm mb-4 tracking-wider">
            /education
          </p>
          <h2 className="heading-lg text-white mb-4">
            Academic <span className="text-gradient">Background</span>
          </h2>
          <p className="body-md max-w-2xl">
            My educational journey has equipped me with strong fundamentals in computer science 
            and a passion for continuous learning.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="education-timeline space-y-8 mb-16">
          {educationData.map((edu, index) => (
            <div
              key={edu.id}
              className="education-card group relative"
            >
              <div className="flex flex-col lg:flex-row gap-6 p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan/30 hover:bg-cyan/5 transition-all duration-300">
                {/* Icon & Connector */}
                <div className="flex lg:flex-col items-center gap-4">
                  <div className={`p-4 rounded-xl bg-${edu.color}/10 border border-${edu.color}/30`}>
                    <edu.icon className={`w-8 h-8 text-${edu.color}`} />
                  </div>
                  {index < educationData.length - 1 && (
                    <div className="hidden lg:block w-px flex-1 bg-gradient-to-b from-cyan/30 to-transparent min-h-[60px]" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-display font-bold text-white group-hover:text-cyan transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-gray-400 mt-1">{edu.institution}</p>
                      <p className="text-sm text-gray-500">{edu.location}</p>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-2">
                      <span className="px-3 py-1 bg-cyan/10 border border-cyan/30 rounded-full text-cyan text-sm font-mono">
                        {edu.period}
                      </span>
                      <div className="text-right">
                        <p className="text-2xl font-display font-bold text-cyan">{edu.score}</p>
                        <p className="text-xs text-gray-500">{edu.scoreLabel}</p>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {edu.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-gray-300"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="achievements-section">
          <h3 className="heading-md text-white mb-8 text-center">
            Academic <span className="text-gradient">Highlights</span>
          </h3>
          
          <div className="achievements-grid grid sm:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <div
                key={achievement.label}
                className="achievement-card p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan/30 hover:bg-cyan/5 transition-all duration-300 text-center group"
              >
                <achievement.icon className="w-10 h-10 text-cyan mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <p className="text-2xl font-display font-bold text-white mb-1">{achievement.value}</p>
                <p className="text-sm text-gray-400">{achievement.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
