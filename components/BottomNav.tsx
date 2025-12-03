import React from 'react';
import { Home, BookOpen, BrainCircuit, User } from 'lucide-react';
import { AppRoute } from '../types';

interface BottomNavProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentRoute, onNavigate }) => {
  const navItems = [
    { route: AppRoute.HOME, icon: Home, label: 'Inicio' },
    { route: AppRoute.COURSES, icon: BookOpen, label: 'Cursos' },
    { route: AppRoute.QUIZ, icon: BrainCircuit, label: 'Quiz' },
    { route: AppRoute.PROFILE, icon: User, label: 'Perfil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2 bg-gradient-to-t from-slate-900 to-slate-900/95 backdrop-blur-lg border-t border-white/10">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = currentRoute === item.route;
          return (
            <button
              key={item.route}
              onClick={() => onNavigate(item.route)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${
                isActive ? 'text-white' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <div className={`p-2 rounded-full transition-all ${isActive ? 'bg-violet-600 shadow-[0_0_15px_rgba(124,58,237,0.5)]' : 'bg-transparent'}`}>
                <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-xs font-medium ${isActive ? 'opacity-100' : 'opacity-0 hidden sm:block'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};