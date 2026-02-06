
import React from 'react';
import { Database, Terminal, Layers, Box } from 'lucide-react';

const ToolCard = ({ name, icon: Icon, color, delay }: { name: string, icon: any, color: string, delay: string }) => (
  <div 
    className={`flex flex-col items-center justify-center p-4 bg-slate-100/50 dark:bg-slate-950/40 border border-slate-200 dark:border-white/5 rounded-2xl hover:border-slate-300 dark:hover:border-white/20 transition-all hover:scale-105 group relative overflow-hidden`}
    style={{ animation: `fade-in 0.5s ease-out ${delay} forwards`, opacity: 0 }}
  >
    <div className={`absolute -inset-1 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 dark:group-hover:opacity-10 blur-xl transition-opacity`} />
    <div className="mb-2 text-slate-700 dark:text-white group-hover:scale-110 transition-transform duration-300">
      <Icon size={['Anaplan', 'Python', 'Pigment', 'SQL'].includes(name) ? 120 : 28} />
    </div>
    {!['Anaplan', 'Python', 'Pigment', 'SQL'].includes(name) && (
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{name}</span>
    )}
  </div>
);

// Custom component for Anaplan Logo
const AnaplanLogo = ({ size = 130 }: { size?: number }) => (
  <img src="https://ik.imagekit.io/NishantSuman/anaplan.png" alt="Anaplan" style={{ width: size, height: size * 0.6 }} className="object-contain" />
);

// Custom component for Pigment Logo
const PigmentLogo = ({ size = 130 }: { size?: number }) => (
  <img src="https://ik.imagekit.io/NishantSuman/Pigment%20logo.webp" alt="Pigment" style={{ width: size, height: size * 0.6 }} className="object-contain" />
);

// Custom component for Python Logo
const PythonLogo = ({ size = 130 }: { size?: number }) => (
  <img src="https://ik.imagekit.io/NishantSuman/Python%20image.png" alt="Python" style={{ width: size, height: size * 0.6 }} className="object-contain" />
);

// Custom component for SQL Logo
const SQLLogo = ({ size = 130 }: { size?: number }) => (
  <img src="https://ik.imagekit.io/NishantSuman/SQL%20Logo.jpg" alt="SQL" style={{ width: size, height: size * 0.6 }} className="object-contain" />
);

export const DashboardPreview: React.FC = () => {
  return (
    <div className="flex flex-col h-full p-6 bg-slate-50/50 dark:bg-slate-950/20 backdrop-blur-3xl rounded-[2rem] border border-slate-200 dark:border-white/5 relative overflow-hidden justify-center">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,_rgba(6,182,212,0.1),_transparent)] pointer-events-none" />
      
      <div className="mb-6 text-center">
        <h4 className="text-[10px] font-black text-cyan-600 dark:text-cyan-500 uppercase tracking-[0.3em] mb-1.5">Enterprise Stack</h4>
        <p className="text-lg font-bold text-slate-800 dark:text-white tracking-tight">Currently deploying high-impact tools</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ToolCard 
          name="Python" 
          icon={PythonLogo} 
          color="from-blue-500 to-cyan-500" 
          delay="0.1s" 
        />
        <ToolCard 
          name="Anaplan" 
          icon={AnaplanLogo} 
          color="from-cyan-400 to-emerald-400" 
          delay="0.2s" 
        />
        <ToolCard 
          name="Pigment" 
          icon={PigmentLogo} 
          color="from-indigo-500 to-purple-500" 
          delay="0.3s" 
        />
        <ToolCard 
          name="SQL" 
          icon={SQLLogo} 
          color="from-slate-400 to-blue-400" 
          delay="0.4s" 
        />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};
