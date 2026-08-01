import React, { useState } from 'react';
import { PERSONAL_INFO, PROJECTS, INTERNSHIP_DATA, EDUCATION_DATA, CERTIFICATIONS, ACHIEVEMENTS } from '../data/portfolioData';
import { FileText, Download, Copy, Printer, Check, X, ShieldCheck, Sparkles } from 'lucide-react';

interface AtsResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  showToast: (msg: string) => void;
}

export const AtsResumeModal: React.FC<AtsResumeModalProps> = ({ isOpen, onClose, showToast }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Generate plain text ATS formatted resume content
  const resumePlainText = `
===================================================================
SAPTHA PREETHI S
B.Tech Information Technology | Java Full Stack Developer
Email: ${PERSONAL_INFO.email}
GitHub: ${PERSONAL_INFO.github}
LinkedIn: ${PERSONAL_INFO.linkedin}
LeetCode: ${PERSONAL_INFO.leetcode}
Location: ${PERSONAL_INFO.location}
===================================================================

PROFESSIONAL SUMMARY
${PERSONAL_INFO.shortIntro}

-------------------------------------------------------------------
EDUCATION
-------------------------------------------------------------------
Degree: ${EDUCATION_DATA.degree}
Branch: ${EDUCATION_DATA.branch}
Status: ${EDUCATION_DATA.status}
CGPA: ${EDUCATION_DATA.cgpa}
Expected Graduation: ${EDUCATION_DATA.expectedGraduation}
Period: ${EDUCATION_DATA.period}
Core Coursework: ${EDUCATION_DATA.relevantCoursework.join(', ')}

-------------------------------------------------------------------
CERTIFICATIONS & CREDENTIALS
-------------------------------------------------------------------
1. NPTEL - Programming in Java (Elite Certificate)
   Issuer: NPTEL / IIT Kharagpur | Year: 2025
2. Infosys Internship Completion Certificate
   Issuer: Infosys Springboard | Jan 2026

-------------------------------------------------------------------
CODING PROFILES & RATINGS
-------------------------------------------------------------------
- LeetCode: 200+ Problems Solved (${PERSONAL_INFO.leetcode})
- HackerRank: 4-Star Badge in Java (${PERSONAL_INFO.hackerrank})
- GitHub: Open Source Java Full Stack Projects (${PERSONAL_INFO.github})

-------------------------------------------------------------------
TECHNICAL SKILLS
-------------------------------------------------------------------
- Programming Languages: Java, C, JavaScript, SQL
- Frontend: React.js, HTML5, CSS3, Tailwind CSS, JavaScript (ES6+)
- Backend & DB: Spring Boot, REST APIs, MySQL, Node.js (Basics), Express.js
- Developer Tools: Git, GitHub, VS Code, Eclipse, Postman, Maven
- Core CS Concepts: Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), DBMS, Operating Systems, Computer Networks, SDLC
- Soft Skills: Problem Solving, Team Collaboration, Communication, Quick Learner

-------------------------------------------------------------------
CORPORATE INTERNSHIP
-------------------------------------------------------------------
Company: ${INTERNSHIP_DATA.company}
Role: ${INTERNSHIP_DATA.role}
Duration: ${INTERNSHIP_DATA.duration}
Project: ${INTERNSHIP_DATA.projectWorkedOn}
Key Responsibilities:
${INTERNSHIP_DATA.responsibilities.map(r => `  - ${r}`).join('\n')}

-------------------------------------------------------------------
FEATURED PROJECTS
-------------------------------------------------------------------
1. ${PROJECTS[0].title}
   Tech Stack: ${PROJECTS[0].techStack.join(', ')}
   Description: ${PROJECTS[0].description}

2. ${PROJECTS[1].title}
   Tech Stack: ${PROJECTS[1].techStack.join(', ')}
   Description: ${PROJECTS[1].description}

3. ${PROJECTS[2].title}
   Tech Stack: ${PROJECTS[2].techStack.join(', ')}
   Description: ${PROJECTS[2].description}

-------------------------------------------------------------------
KEY ACHIEVEMENTS
-------------------------------------------------------------------
${ACHIEVEMENTS.map(a => `- ${a.title}: ${a.description}`).join('\n')}
===================================================================
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(resumePlainText);
    setCopied(true);
    showToast("ATS Resume text copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadTxtResume = () => {
    const element = document.createElement("a");
    const file = new Blob([resumePlainText], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "Saptha_Preethi_S_ATS_Resume.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast("Downloaded Saptha_Preethi_S_ATS_Resume.txt");
  };

  const triggerPrint = () => {
    window.print();
  };

  const keywords = ["Java", "Spring Boot", "CGPA 8.3", "NPTEL Elite", "HackerRank 4-Star", "LeetCode 200+", "React.js", "REST APIs", "MySQL", "Infosys Intern"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl glass-panel rounded-3xl border border-white/20 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between bg-gray-900/90">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-500/40 text-cyan-400">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span>ATS-Friendly Developer Resume</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-green-950 text-green-300 border border-green-500/40 font-bold">
                  98% ATS Score
                </span>
              </h3>
              <p className="text-xs text-gray-400 font-mono">
                Targeted for Tier-1 Product & IT Placement Drives (2027 Batch)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ATS Keyword Check Ribbon */}
        <div className="px-6 py-2.5 bg-cyan-950/40 border-b border-cyan-500/20 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-cyan-300 font-medium flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>ATS Parsed Keywords:</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {keywords.map((kw) => (
              <span key={kw} className="px-2 py-0.5 rounded bg-gray-900 border border-cyan-500/30 text-cyan-300 font-mono text-[10px]">
                ✓ {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Body - Resume View */}
        <div className="p-6 overflow-y-auto space-y-6 text-gray-200 font-sans">
          
          <div className="bg-[#070a14] rounded-2xl p-6 sm:p-8 border border-gray-800 space-y-6 font-mono text-xs sm:text-sm leading-relaxed select-text">
            
            {/* Header */}
            <div className="border-b border-gray-800 pb-4 text-center sm:text-left space-y-1">
              <h2 className="text-2xl font-bold text-white font-sans tracking-tight">{PERSONAL_INFO.name}</h2>
              <p className="text-cyan-400 font-semibold">{PERSONAL_INFO.roles.join(' | ')}</p>
              <div className="flex flex-wrap gap-4 text-xs text-gray-400 pt-2 font-mono">
                <span>Email: {PERSONAL_INFO.email}</span>
                <span>GitHub: github.com/sapthapreethi-2006</span>
                <span>LeetCode: 200+ Solved</span>
                <span>Location: Tamil Nadu, India</span>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-cyan-300 uppercase tracking-wider">Professional Summary</h3>
              <p className="text-gray-300 font-sans">{PERSONAL_INFO.shortIntro}</p>
            </div>

            {/* Education */}
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-cyan-300 uppercase tracking-wider">Education</h3>
              <div className="flex justify-between font-sans">
                <div>
                  <span className="font-bold text-white">{EDUCATION_DATA.degree} — {EDUCATION_DATA.branch}</span>
                  <p className="text-xs text-gray-400">Status: {EDUCATION_DATA.status} | CGPA: <strong className="text-amber-300">{EDUCATION_DATA.cgpa}</strong></p>
                </div>
                <span className="text-cyan-400">Expected Grad: {EDUCATION_DATA.expectedGraduation}</span>
              </div>
            </div>

            {/* Certifications & Ratings */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-cyan-300 uppercase tracking-wider">Certifications & Ratings</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-300 font-sans">
                <li><strong className="text-white">NPTEL:</strong> Programming in Java (Elite Certificate - 2025)</li>
                <li><strong className="text-white">Infosys:</strong> Corporate Internship Completion Certificate (Jan 2026)</li>
                <li><strong className="text-white">HackerRank:</strong> 4-Star Badge in Java</li>
                <li><strong className="text-white">LeetCode:</strong> 200+ Solved Problems</li>
              </ul>
            </div>

            {/* Technical Skills */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-cyan-300 uppercase tracking-wider">Technical Skills</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-300 font-sans">
                <li><strong className="text-white">Languages:</strong> Java, C, JavaScript (ES6+), SQL</li>
                <li><strong className="text-white">Frontend:</strong> React.js, HTML5, CSS3, Tailwind CSS</li>
                <li><strong className="text-white">Backend:</strong> Spring Boot, RESTful APIs, Node.js (Basics), Express.js</li>
                <li><strong className="text-white">Databases:</strong> MySQL, SQLite, H2 Database</li>
                <li><strong className="text-white">Tools:</strong> Git, GitHub, VS Code, Eclipse, Postman, Maven</li>
                <li><strong className="text-white">CS Fundamentals:</strong> OOP, Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, SDLC</li>
              </ul>
            </div>

            {/* Experience */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-cyan-300 uppercase tracking-wider">Corporate Internship</h3>
              <div>
                <div className="flex justify-between font-bold text-white font-sans">
                  <span>{INTERNSHIP_DATA.company} — {INTERNSHIP_DATA.role}</span>
                  <span className="text-cyan-400">{INTERNSHIP_DATA.duration}</span>
                </div>
                <p className="text-xs text-gray-400 italic">Project: {INTERNSHIP_DATA.projectWorkedOn}</p>
                <ul className="list-disc pl-5 space-y-1 text-gray-300 font-sans mt-2">
                  {INTERNSHIP_DATA.responsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Projects */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-cyan-300 uppercase tracking-wider">Featured Projects</h3>
              {PROJECTS.map((p) => (
                <div key={p.id} className="space-y-1 pt-1">
                  <div className="font-bold text-white font-sans">{p.title}</div>
                  <p className="text-xs text-gray-400 font-mono">Tech Stack: {p.techStack.join(', ')}</p>
                  <p className="text-xs text-gray-300 font-sans">{p.description}</p>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 border-t border-gray-800 bg-gray-900/90 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <ShieldCheck className="w-4 h-4 text-green-400" />
            <span>Ready for placement portal uploads & recruiter emails</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={copyToClipboard}
              className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold flex items-center gap-2 transition-all"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
              <span>{copied ? "Copied!" : "Copy Text"}</span>
            </button>

            <button
              onClick={downloadTxtResume}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white text-xs font-semibold flex items-center gap-2 shadow-md shadow-cyan-500/20"
            >
              <Download className="w-4 h-4" />
              <span>Download TXT Resume</span>
            </button>

            <button
              onClick={triggerPrint}
              className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold flex items-center gap-2"
              title="Print or Save as PDF"
            >
              <Printer className="w-4 h-4 text-purple-400" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
