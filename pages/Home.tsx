import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { UserStats, Course } from '../types';
import { Flame, Trophy, Star, ArrowUpRight, BrainCircuit } from 'lucide-react';

interface HomeProps {
  stats: UserStats;
  onNavigateToCourse: (id: string) => void;
  onNavigateToQuiz: () => void;
}

const FEATURED_COURSES: Partial<Course>[] = [
  { id: 'c1', title: 'Diseño UX Avanzado', category: 'Diseño', image: 'https://picsum.photos/400/200?random=1', lessonsCount: 24 },
  { id: 'c2', title: 'React Masters', category: 'Desarrollo', image: 'https://picsum.photos/400/200?random=2', lessonsCount: 42 },
];

export const Home: React.FC<HomeProps> = ({ stats, onNavigateToCourse, onNavigateToQuiz }) => {
  return (
    <div className="p-6 space-y-8 pb-24">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-slate-400 text-sm font-medium">Bienvenido de nuevo,</h2>
          <h1 className="text-2xl font-bold text-white">Alex Dev</h1>
        </div>
        <div className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
          <span className="text-orange-400 font-bold">{stats.streak}</span>
        </div>
      </header>

      {/* Stats Overview */}
      <section className="grid grid-cols-2 gap-4">
        <GlassCard className="p-4 flex flex-col items-center justify-center gap-2">
          <div className="p-3 rounded-full bg-violet-500/20 text-violet-400">
            <Trophy size={24} />
          </div>
          <span className="text-2xl font-bold text-white">{stats.points}</span>
          <span className="text-xs text-slate-400">Puntos Totales</span>
        </GlassCard>
        <GlassCard className="p-4 flex flex-col items-center justify-center gap-2">
          <div className="p-3 rounded-full bg-emerald-500/20 text-emerald-400">
            <Star size={24} />
          </div>
          <span className="text-2xl font-bold text-white">Lvl {stats.level}</span>
          <span className="text-xs text-slate-400">Nivel Actual</span>
        </GlassCard>
      </section>

      {/* Continue Learning */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">Continuar Aprendiendo</h3>
        </div>
        <GlassCard className="p-4 flex items-center gap-4" hoverEffect onClick={() => onNavigateToCourse('c2')}>
          <div className="w-16 h-16 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
            <span className="text-2xl">⚛️</span>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-white">React Patterns</h4>
            <div className="mt-2 w-full bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 h-full w-[65%]"></div>
            </div>
            <p className="text-xs text-slate-400 mt-1">65% Completado</p>
          </div>
        </GlassCard>
      </section>

      {/* Daily Challenge */}
      <section>
         <GlassCard className="p-6 bg-gradient-to-r from-orange-500/10 to-pink-500/10 border-orange-500/20" hoverEffect onClick={onNavigateToQuiz}>
            <div className="flex justify-between items-start">
              <div>
                <span className="px-2 py-1 rounded text-[10px] font-bold bg-orange-500 text-white uppercase tracking-wider">Diario</span>
                <h3 className="text-xl font-bold text-white mt-2">Quiz Rápido</h3>
                <p className="text-sm text-slate-400 mt-1">Gana +50 XP en 2 minutos</p>
              </div>
              <div className="p-3 bg-orange-500 rounded-xl shadow-lg shadow-orange-500/20">
                <BrainCircuit size={24} className="text-white" />
              </div>
            </div>
         </GlassCard>
      </section>

      {/* Featured Courses */}
      <section>
        <h3 className="text-lg font-semibold text-white mb-4">Destacados para ti</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {FEATURED_COURSES.map(course => (
            <GlassCard key={course.id} className="min-w-[260px] snap-center p-0" hoverEffect onClick={() => onNavigateToCourse(course.id!)}>
              <div className="h-32 w-full relative">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                <div className="absolute bottom-2 left-3">
                  <span className="text-xs font-bold bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded text-white">{course.category}</span>
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-white">{course.title}</h4>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-slate-400">{course.lessonsCount} Lecciones</span>
                  <button className="p-1.5 bg-white/10 rounded-full hover:bg-white/20">
                    <ArrowUpRight size={16} className="text-white" />
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
};