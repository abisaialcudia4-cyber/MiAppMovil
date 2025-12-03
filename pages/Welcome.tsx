import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { AppRoute } from '../types';

interface WelcomeProps {
  onStart: () => void;
}

export const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-slate-900 to-black">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-violet-600/30 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-500/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="z-10 flex flex-col items-center text-center space-y-8 max-w-md w-full">
        <div className="relative">
          <div className="absolute inset-0 bg-violet-500 blur-2xl opacity-50 rounded-full"></div>
          <div className="relative bg-gradient-to-br from-violet-600 to-indigo-600 p-5 rounded-3xl shadow-2xl border border-white/20">
            <Sparkles size={48} className="text-white" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-200 to-violet-400">
            Lumina
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            Aprende sin límites. Domina nuevas habilidades con cursos interactivos y quizzes potenciados por IA.
          </p>
        </div>

        <div className="w-full space-y-4 pt-8">
          <button
            onClick={onStart}
            className="w-full group relative flex items-center justify-center gap-3 py-4 px-8 bg-white text-indigo-900 rounded-2xl font-bold text-lg hover:bg-indigo-50 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
          >
            Comenzar Ahora
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="w-full py-4 text-slate-400 hover:text-white font-medium transition-colors text-sm">
            ¿Ya tienes cuenta? Inicia sesión
          </button>
        </div>
      </div>
    </div>
  );
};