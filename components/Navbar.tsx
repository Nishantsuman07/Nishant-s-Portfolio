
import React, { useState, useEffect } from 'react';
import { Menu, X, BarChart3, ChevronRight } from 'lucide-react';

const NavLink: React.FC<{ href: string; children: React.ReactNode; onClick?: () => void }> = ({ href, children, onClick }) => (
  <a 
    href={href} 
    onClick={onClick}
    className="text-slate-500 hover:text-cyan-600 transition-colors font-semibold text-[13px] tracking-tight"
  >
    {children}
  </a>
);

interface NavbarProps {
  onResumeClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onResumeClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl py-3 border-b border-slate-200/60 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-10">
          <div className="flex items-center gap-2.5 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-9 h-9 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:bg-cyan-600 transition-all duration-300 transform group-hover:rotate-6">
              <BarChart3 size={18} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[15px] font-black tracking-tighter text-slate-900">SUMAN.DATA</span>
              <span className="text-[9px] font-bold text-cyan-600 tracking-widest uppercase">Analytics</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#experience">Experience</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#contact">Contact</NavLink>
            
            <button 
              onClick={onResumeClick}
              className="px-5 py-2 bg-slate-900 hover:bg-cyan-600 text-white text-[12px] font-extrabold rounded-full transition-all duration-300 shadow-md flex items-center gap-1.5 group"
            >
              Resume <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900 p-2 bg-slate-100 rounded-lg">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 animate-in slide-in-from-top-4 duration-300 shadow-xl">
          <div className="px-6 py-8 space-y-4">
            <a href="#about" onClick={() => setIsOpen(false)} className="block text-xl font-bold text-slate-900">About</a>
            <a href="#skills" onClick={() => setIsOpen(false)} className="block text-xl font-bold text-slate-900">Skills</a>
            <a href="#experience" onClick={() => setIsOpen(false)} className="block text-xl font-bold text-slate-900">Experience</a>
            <a href="#projects" onClick={() => setIsOpen(false)} className="block text-xl font-bold text-slate-900">Projects</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block text-xl font-bold text-slate-900">Contact</a>
            <button 
              onClick={() => { setIsOpen(false); onResumeClick(); }}
              className="w-full py-4 bg-slate-900 text-white text-lg font-black rounded-2xl"
            >
              Resume
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};