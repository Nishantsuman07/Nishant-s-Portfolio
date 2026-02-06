
import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Download, 
  ExternalLink, 
  Award,
  Terminal,
  LineChart,
  BrainCircuit,
  Database,
  X,
  FileText,
  Play,
  Globe,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { DashboardPreview } from './components/DashboardPreview';
import { 
  EXPERIENCES, 
  PROJECTS, 
  SKILL_CATEGORIES, 
  ACHIEVEMENTS 
} from './constants';

// Custom Logos for Niche Skills
const SkillLogo = ({ name }: { name: string }) => {
  if (name === 'SQL') return (
    <img src="https://ik.imagekit.io/NishantSuman/SQL%20Logo.jpg" alt="SQL" className="w-24 h-14 object-contain" />
  );
  if (name === 'Anaplan') return (
    <img src="https://ik.imagekit.io/NishantSuman/anaplan.png" alt="Anaplan" className="w-32 h-16 object-contain" />
  );
  if (name === 'Pigment') return (
    <img src="https://ik.imagekit.io/NishantSuman/Pigment%20logo.webp" alt="Pigment" className="w-24 h-14 object-contain" />
  );
  if (name === 'Power BI') return <LineChart className="w-5 h-5 text-yellow-500" />;
  if (name === 'Excel Advanced') return <FileText className="w-5 h-5 text-green-600" />;
  if (name === 'Python') return (
    <img src="https://ik.imagekit.io/NishantSuman/Python%20image.png" alt="Python" className="w-24 h-14 object-contain" />
  );
  if (name === 'ReactJS') return <Globe className="w-5 h-5 text-cyan-500" />;
  return <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />;
};

const App: React.FC = () => {
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Force light mode
    document.documentElement.classList.remove('dark');
    
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownload = () => {
    const resumeUrl = 'https://drive.google.com/file/d/15L7IZrAApLKq8nbrsZaKmOk31-S5Mtbv/view?usp=sharing';
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Nishant_Chandra_Suman_Resume.pdf';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setShowResumeModal(false);
  };

  const IMAGE_ONLY_SKILLS = ['Anaplan', 'Python', 'Pigment', 'SQL'];

  return (
    <div className="min-h-screen relative bg-white selection:bg-cyan-100 selection:text-cyan-900">
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cyan-500 to-indigo-600 z-[100] transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
      />
      
      <Navbar onResumeClick={() => setShowResumeModal(true)} />

      {/* Confirmation Dialog */}
      {showResumeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-md" onClick={() => setShowResumeModal(false)} />
          <div className="relative bg-white border border-slate-200 rounded-[2.5rem] p-10 max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-300">
            <button onClick={() => setShowResumeModal(false)} className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors"><X size={20} /></button>
            <div className="flex items-center justify-center w-16 h-16 bg-cyan-50 text-cyan-500 rounded-3xl mb-6 mx-auto border border-cyan-100">
              <FileText size={32} />
            </div>
            <h3 className="text-2xl font-black text-center mb-2 text-slate-900 tracking-tight">Accessing Resume</h3>
            <p className="text-slate-500 text-center mb-8 font-medium">Downloading Nishant's latest profile for your review.</p>
            <div className="flex flex-col gap-4">
              <button 
                onClick={handleDownload} 
                className="w-full py-4 bg-slate-900 hover:bg-cyan-600 text-white font-black text-sm rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2 transform hover:scale-[1.02]"
              >
                <Download size={18} /> Confirm Download
              </button>
              <button onClick={() => setShowResumeModal(false)} className="w-full py-4 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-200 transition-all text-slate-600 font-bold text-sm">Dismiss</button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section / About */}
      <section id="about" className="relative pt-32 pb-20 px-6 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute top-[-20%] left-[50%] -translate-x-1/2 w-[1000px] h-[600px] bg-cyan-500/5 blur-[120px] rounded-full -z-10" />
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-[11px] font-black uppercase tracking-widest">
              <Sparkles size={12} className="animate-pulse" />
              <span>Available for 2026 Roles</span>
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] text-slate-900">
                Nishant <br />
                <span className="bg-gradient-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent">Chandra Suman</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-500 font-bold tracking-tight">Data Analyst @ Polestar | SDE | DTU'25</p>
            </div>
            <p className="text-lg text-slate-500 leading-relaxed max-w-xl border-l-4 border-cyan-500 pl-6 italic font-medium">
              "Turning complex data into actionable narratives. Specialist in high-dimensional forecasting and interactive intelligence systems."
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button onClick={() => setShowResumeModal(true)} className="px-8 py-4 bg-slate-900 text-white font-black text-sm rounded-2xl flex items-center gap-2 hover:bg-cyan-600 transition-all shadow-xl hover:-translate-y-1">
                <Download size={18} /> Get Portfolio
              </button>
              <a href="#projects" className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-900 font-black text-sm rounded-2xl hover:bg-slate-50 transition-all flex items-center gap-2">
                Explore Work <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <div className="relative">
             <div className="absolute -inset-4 bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 blur-3xl opacity-50 -z-10 rounded-[3rem]" />
             <div className="p-1 bg-gradient-to-br from-slate-200 to-transparent rounded-[3rem]">
                <div className="bg-white/80 backdrop-blur-3xl border border-white rounded-[2.9rem] overflow-hidden shadow-2xl h-[450px]">
                  <DashboardPreview />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-cyan-600 font-black uppercase tracking-[0.3em] text-[11px] block mb-3">Timeline</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Professional Path</h2>
          </div>
          <div className="space-y-6">
            {EXPERIENCES.map((exp, i) => (
              <div key={i} className="group relative pl-10 border-l-2 border-slate-200 hover:border-cyan-500 transition-colors">
                <div className="absolute w-5 h-5 bg-white border-4 border-slate-200 group-hover:border-cyan-500 group-hover:scale-125 rounded-full -left-[11px] top-0 transition-all duration-300 shadow-sm" />
                <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem] group-hover:shadow-xl transition-all duration-500">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 group-hover:text-cyan-600 transition-colors">{exp.role}</h3>
                      <p className="text-cyan-600 font-extrabold text-base">{exp.company}</p>
                    </div>
                    <span className="px-4 py-1.5 bg-slate-100 text-slate-500 font-bold text-xs rounded-full">{exp.period}</span>
                  </div>
                  <ul className="space-y-3 text-slate-500 font-medium">
                    {exp.points.map((pt, pi) => (
                      <li key={pi} className="flex gap-4 items-start">
                        <div className="mt-2 w-2 h-2 rounded-full bg-cyan-500 shrink-0" />
                        <span className="text-sm leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-cyan-600 font-black uppercase tracking-[0.3em] text-[11px] block mb-3">Portfolio</span>
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Selected Case Studies</h2>
            </div>
            <a href="https://github.com/NishantSuman" target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl font-black uppercase text-[10px] tracking-widest text-slate-900 transition-all flex items-center gap-2">
              All Repos <Github size={14} />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {PROJECTS.map((proj, i) => (
              <div key={i} className="group bg-white rounded-[3rem] border border-slate-200 overflow-hidden hover:border-cyan-300 transition-all duration-500 hover:shadow-2xl">
                <div className="h-60 overflow-hidden relative">
                  <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80" />
                  {proj.metrics && (
                    <div className="absolute bottom-6 left-6">
                      <span className="px-3 py-1 bg-slate-900 text-white text-[10px] font-black rounded-lg uppercase tracking-widest shadow-lg">
                        {proj.metrics}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-8 pt-4">
                  <h3 className="text-2xl font-black mb-3 text-slate-900 group-hover:text-cyan-600 transition-colors tracking-tight">{proj.title}</h3>
                  <p className="text-slate-500 mb-8 line-clamp-2 text-sm font-medium leading-relaxed">{proj.description}</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {proj.tech.map((t, ti) => (
                      <span key={ti} className="text-[10px] font-extrabold uppercase text-slate-600 px-3 py-1 bg-slate-50 rounded-full border border-slate-200">{t}</span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 bg-slate-50 hover:bg-slate-100 rounded-2xl font-black text-xs flex items-center justify-center gap-2 border border-slate-200 text-slate-900 transition-all"><Github size={16} /> Source</a>
                    )}
                    {proj.liveUrl && (
                      <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 bg-slate-900 hover:bg-cyan-600 text-white rounded-2xl font-black text-xs flex items-center justify-center gap-2 shadow-lg transition-all"><Play size={14} fill="currentColor" /> Preview</a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-cyan-600 font-black uppercase tracking-[0.3em] text-[11px] block mb-3">Capabilities</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Stack & Arsenal</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SKILL_CATEGORIES.map((cat, i) => (
              <div key={i} className="p-10 bg-white rounded-[3rem] border border-slate-200 hover:shadow-2xl transition-all duration-500">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-cyan-600 shadow-inner">
                    {cat.icon === 'Terminal' ? <Terminal size={28} /> : cat.icon === 'LineChart' ? <LineChart size={28} /> : <BrainCircuit size={28} />}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">{cat.name}</h3>
                </div>
                <div className="space-y-3">
                  {cat.skills.map((skill, si) => (
                    <div key={si} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md hover:border-cyan-100 transition-all group">
                      {!IMAGE_ONLY_SKILLS.includes(skill) && (
                        <span className="font-extrabold text-sm text-slate-600 group-hover:text-slate-900">{skill}</span>
                      )}
                      <div className={IMAGE_ONLY_SKILLS.includes(skill) ? 'w-full flex justify-center' : ''}>
                        <SkillLogo name={skill} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
          {ACHIEVEMENTS.map((ach, i) => (
            <div key={i} className="space-y-4">
              <div className="w-16 h-16 bg-cyan-50 text-cyan-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner border border-cyan-100"><Award size={32} /></div>
              <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{ach.rank || 'Success'}</h3>
              <h4 className="text-[11px] font-black text-cyan-600 uppercase tracking-widest">{ach.title}</h4>
              <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-[250px] mx-auto">{ach.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 shadow-2xl relative overflow-hidden text-white">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[100px]" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-5xl md:text-6xl font-black tracking-tighter leading-none">Let's build <br /> <span className="text-cyan-400">future together.</span></h2>
                <p className="text-xl text-slate-400 font-medium">Currently considering roles for Q1-Q2 2026.</p>
                <div className="space-y-6 pt-4">
                  <a href="mailto:sumannishant2003@gmail.com" className="flex items-center gap-6 group w-fit">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-slate-900 transition-all duration-300 shadow-xl"><Mail size={24} /></div>
                    <span className="text-lg font-bold group-hover:text-cyan-400 transition-colors tracking-tight">sumannishant2003@gmail.com</span>
                  </a>
                  <a href="https://linkedin.com/in/NishantSuman" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group w-fit">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-slate-900 transition-all duration-300 shadow-xl"><Linkedin size={24} /></div>
                    <span className="text-lg font-bold group-hover:text-cyan-400 transition-colors tracking-tight">Nishant Chandra Suman</span>
                  </a>
                </div>
              </div>
              <form className="space-y-4 bg-white/5 p-8 rounded-[2.5rem] backdrop-blur-xl border border-white/10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-cyan-400 outline-none transition-all placeholder:text-white/30 font-bold text-sm" placeholder="Your Name" />
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-cyan-400 outline-none transition-all placeholder:text-white/30 font-bold text-sm" placeholder="Email Address" />
                </div>
                <textarea rows={3} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-cyan-400 outline-none transition-all placeholder:text-white/30 font-bold text-sm resize-none" placeholder="How can I help?"></textarea>
                <button className="w-full py-5 bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-black text-sm rounded-2xl transition-all shadow-xl uppercase tracking-widest transform hover:scale-[1.02]">SEND MESSAGE</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <Database className="w-8 h-8 text-cyan-500" />
              <span className="font-black text-xl text-slate-900 tracking-tighter uppercase">Suman.Analytics</span>
            </div>
            <p className="text-xs text-slate-400 font-black uppercase tracking-[0.3em]">DTU '25 // SOFTWARE ENGINEER</p>
          </div>
          <div className="flex gap-10">
            <a href="https://github.com/Nishantsuman07" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-all hover:scale-125"><Github size={24} /></a>
            <a href="https://www.linkedin.com/in/nishant-suman-7071b8226/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-all hover:scale-125"><Linkedin size={24} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;