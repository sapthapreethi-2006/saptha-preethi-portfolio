import React, { useState } from 'react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Award, GraduationCap, CheckCircle2, ShieldCheck, Eye, Sparkles, X, ExternalLink } from 'lucide-react';
import { CertificationItem } from '../types';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <section id="certifications" className="py-20 relative bg-[#0b0f19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wider uppercase">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Industry & academic credentials verifying Java domain mastery and corporate internship completion.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="glass-panel glass-panel-hover rounded-3xl p-8 border border-white/10 space-y-6 flex flex-col justify-between relative group"
            >
              <div className="space-y-4">
                
                {/* Header row with Icon & Badge */}
                <div className="flex items-start justify-between gap-4">
                  <div className="p-3.5 rounded-2xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 group-hover:scale-110 transition-transform">
                    {cert.id === 'nptel-java' ? (
                      <GraduationCap className="w-8 h-8 text-cyan-300" />
                    ) : (
                      <Award className="w-8 h-8 text-purple-300" />
                    )}
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-gradient-to-r from-cyan-950 via-blue-950 to-purple-950 text-cyan-300 border border-cyan-500/40 shadow-sm">
                    {cert.badge}
                  </span>
                </div>

                {/* Certificate Name & Issuer */}
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {cert.name}
                  </h3>
                  <div className="text-xs text-gray-400 font-medium flex items-center gap-2">
                    <span className="text-cyan-400 font-semibold">{cert.issuer}</span>
                    <span>•</span>
                    <span className="font-mono">{cert.date}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-300 leading-relaxed">
                  {cert.description}
                </p>

                {/* Credential ID tag */}
                {cert.credentialId && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-900 border border-gray-800 text-[11px] text-gray-400 font-mono">
                    <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
                    <span>Credential ID: {cert.credentialId}</span>
                  </div>
                )}

              </div>

              {/* View Certificate Button */}
              <div className="pt-4 border-t border-gray-800">
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="w-full py-3 rounded-xl bg-gray-900 hover:bg-gray-800 border border-cyan-500/30 text-cyan-300 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md group-hover:border-cyan-400"
                >
                  <Eye className="w-4 h-4 text-cyan-400" />
                  <span>View Certificate Details</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* View Certificate Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl glass-panel rounded-3xl border border-white/20 p-6 sm:p-8 space-y-6 shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-500/40 text-cyan-300">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{selectedCert.name}</h3>
                  <p className="text-xs text-cyan-400 font-mono">{selectedCert.issuer} — {selectedCert.date}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Certificate Verification Preview Box */}
            <div className="bg-[#070a14] rounded-2xl p-6 border border-cyan-500/30 space-y-4 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-950 text-green-300 border border-green-500/40 text-xs font-bold font-mono">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Official Credential ({selectedCert.badge})</span>
              </div>
              
              <h4 className="text-2xl font-extrabold text-white tracking-tight">{selectedCert.name}</h4>
              <p className="text-xs text-gray-300 leading-relaxed max-w-md mx-auto">
                {selectedCert.description}
              </p>

              <div className="pt-2 text-xs font-mono text-gray-400">
                Issued to: <strong className="text-white">Saptha Preethi S</strong> | B.Tech Information Technology
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-gray-400 font-mono">
                ID: {selectedCert.credentialId}
              </span>
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs"
              >
                Close Preview
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
