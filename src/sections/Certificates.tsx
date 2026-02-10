import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ExternalLink, Download, Eye, X, CheckCircle, Calendar, Hash, Building2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const certificates = [
  {
    id: 1,
    title: 'IBM AI Developer Professional Certificate',
    issuer: 'IBM',
    date: '2024',
    credentialId: 'IBM-AD-2024-XXXX',
    image: '/certificate-ibm-ai.jpg',
    skills: ['Machine Learning', 'Deep Learning', 'Python', 'TensorFlow', 'Neural Networks', 'Computer Vision'],
    description: 'Comprehensive professional certification covering AI fundamentals, machine learning algorithms, deep learning with neural networks, and practical AI application development using IBM Watson and Python.',
    verifyLink: '#',
    downloadLink: '#',
    featured: true,
  },
];

export default function Certificates() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCert, setSelectedCert] = useState<typeof certificates[0] | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.certificates-header',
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

      // Certificate cards animation
      gsap.fromTo(
        '.certificate-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.certificates-grid',
            start: 'top 80%',
          },
        }
      );

      // Stats animation
      gsap.fromTo(
        '.cert-stat',
        { y: 30, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: '.cert-stats',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative py-24 md:py-32 section"
    >
      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="certificates-header mb-16">
          <p className="text-cyan font-mono text-sm mb-4 tracking-wider">
            /certificates
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="heading-lg text-white">
              Professional <span className="text-gradient">Certifications</span>
            </h2>
            <p className="body-md max-w-md">
              Industry-recognized certifications that validate my expertise and commitment to continuous learning.
            </p>
          </div>
        </div>

        {/* Certificate Stats */}
        <div className="cert-stats grid grid-cols-3 gap-4 md:gap-8 mb-12 max-w-2xl mx-auto">
          <div className="cert-stat text-center p-4 rounded-xl bg-white/5 border border-white/10">
            <Award className="w-6 h-6 text-cyan mx-auto mb-2" />
            <p className="text-2xl md:text-3xl font-display font-bold text-white">1+</p>
            <p className="text-xs text-gray-500">Certificates</p>
          </div>
          <div className="cert-stat text-center p-4 rounded-xl bg-white/5 border border-white/10">
            <Building2 className="w-6 h-6 text-cyan mx-auto mb-2" />
            <p className="text-2xl md:text-3xl font-display font-bold text-white">IBM</p>
            <p className="text-xs text-gray-500">Top Issuer</p>
          </div>
          <div className="cert-stat text-center p-4 rounded-xl bg-white/5 border border-white/10">
            <CheckCircle className="w-6 h-6 text-cyan mx-auto mb-2" />
            <p className="text-2xl md:text-3xl font-display font-bold text-white">6+</p>
            <p className="text-xs text-gray-500">Skills Verified</p>
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="certificates-grid">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="certificate-card group relative max-w-4xl mx-auto"
            >
              <div className="relative overflow-hidden rounded-2xl bg-void-light border border-white/10 hover:border-cyan/30 transition-all duration-500">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Certificate Image */}
                  <div className="relative h-64 md:h-auto overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan/20 to-violet/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-void/80 via-transparent to-transparent md:bg-gradient-to-t md:from-void/80 md:via-transparent md:to-transparent" />
                    
                    {/* Featured Badge */}
                    {cert.featured && (
                      <div className="absolute top-4 left-4 px-3 py-1 bg-cyan/20 backdrop-blur-sm border border-cyan/30 rounded-full">
                        <span className="text-xs font-medium text-cyan">Featured</span>
                      </div>
                    )}

                    {/* Quick View Button */}
                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="absolute bottom-4 left-4 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm hover:bg-cyan/20 hover:border-cyan/30 transition-all duration-300"
                    >
                      <Eye className="w-4 h-4" />
                      Quick View
                    </button>
                  </div>

                  {/* Certificate Details */}
                  <div className="p-6 md:p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-3">
                      <Building2 className="w-4 h-4 text-cyan" />
                      <span className="text-sm text-cyan font-medium">{cert.issuer}</span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-3 group-hover:text-cyan transition-colors">
                      {cert.title}
                    </h3>

                    <p className="body-md mb-4 line-clamp-3">
                      {cert.description}
                    </p>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Issued: {cert.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Hash className="w-4 h-4" />
                        <span className="font-mono text-xs">{cert.credentialId}</span>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {cert.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-gray-300"
                        >
                          {skill}
                        </span>
                      ))}
                      {cert.skills.length > 4 && (
                        <span className="px-2 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-gray-400">
                          +{cert.skills.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={cert.verifyLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-cyan text-void font-medium rounded-lg hover:bg-cyan-dark hover:shadow-glow transition-all duration-300 text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Verify
                      </a>
                      <a
                        href={cert.downloadLink}
                        className="flex items-center gap-2 px-4 py-2 border border-white/20 text-white rounded-lg hover:bg-white/5 hover:border-cyan/30 transition-all duration-300 text-sm"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More Coming Soon */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 border-dashed">
            <span className="text-gray-400 text-sm">More certifications coming soon...</span>
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-void-light rounded-2xl border border-white/10 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <h3 className="text-lg font-display font-semibold text-white">{selectedCert.title}</h3>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full rounded-lg"
              />
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between p-4 border-t border-white/10">
              <div className="text-sm text-gray-400">
                <span>Issued by {selectedCert.issuer} • {selectedCert.date}</span>
              </div>
              <div className="flex gap-3">
                <a
                  href={selectedCert.verifyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-cyan text-void font-medium rounded-lg hover:bg-cyan-dark transition-all text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Verify
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
