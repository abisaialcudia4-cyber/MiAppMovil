import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { UserStats, WeeklyData } from '../types';
import { Settings, LogOut, Award, Zap } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

interface ProfileProps {
  stats: UserStats;
}

const WEEKLY_DATA: WeeklyData[] = [
  { day: 'L', xp: 120 },
  { day: 'M', xp: 200 },
  { day: 'X', xp: 150 },
  { day: 'J', xp: 320 },
  { day: 'V', xp: 180 },
  { day: 'S', xp: 450 },
  { day: 'D', xp: 280 },
];

export const Profile: React.FC<ProfileProps> = ({ stats }) => {
  return (
    <div className="p-6 pb-24 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-white">Perfil</h1>
        <button className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-white/10">
          <Settings size={24} />
        </button>
      </div>

      {/* User Info */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-orange-500 via-violet-500 to-blue-500 mb-4">
          <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-900">
             <img src="https://picsum.photos/200" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-white">Alex Dev</h2>
        <span className="text-slate-400">@alexdev_23</span>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
         <GlassCard className="p-4 bg-orange-500/10 border-orange-500/20">
             <div className="flex items-center gap-3 mb-2">
                 <Zap className="text-orange-500" size={20} />
                 <span className="text-xs text-orange-200 uppercase font-bold">Racha</span>
             </div>
             <span className="text-3xl font-bold text-white">{stats.streak} días</span>
         </GlassCard>
         <GlassCard className="p-4 bg-blue-500/10 border-blue-500/20">
             <div className="flex items-center gap-3 mb-2">
                 <Award className="text-blue-500" size={20} />
                 <span className="text-xs text-blue-200 uppercase font-bold">Nivel</span>
             </div>
             <span className="text-3xl font-bold text-white">{stats.level}</span>
         </GlassCard>
      </div>

      {/* Activity Chart */}
      <GlassCard className="p-6 mb-8">
        <h3 className="text-lg font-bold text-white mb-6">Actividad Semanal</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WEEKLY_DATA}>
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }} 
                dy={10}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="xp" radius={[4, 4, 4, 4]}>
                {WEEKLY_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.xp > 300 ? '#8b5cf6' : '#6366f1'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Settings / Actions */}
      <div className="space-y-4">
        <button className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-left text-white hover:bg-white/10 transition-colors">
            Editar Perfil
        </button>
        <button className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-left text-white hover:bg-white/10 transition-colors">
            Suscripción Premium
        </button>
        <button className="w-full p-4 rounded-xl border border-rose-500/30 text-rose-400 flex items-center justify-center gap-2 hover:bg-rose-500/10 transition-colors">
            <LogOut size={18} />
            Cerrar Sesión
        </button>
      </div>
    </div>
  );
};