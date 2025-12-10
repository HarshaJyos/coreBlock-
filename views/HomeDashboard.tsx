import React from 'react';
import { AppView } from '../types';
import { 
  TrendingUp, 
  Calendar, 
  Users, 
  Zap, 
  Clock, 
  ArrowRight,
  Target,
  Trophy,
  GitPullRequest
} from 'lucide-react';

interface HomeDashboardProps {
  onChangeView: (view: AppView) => void;
}

const HomeDashboard: React.FC<HomeDashboardProps> = ({ onChangeView }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Welcome Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back, <span className="text-brand-400 font-semibold">Alex</span>. You're on a 5-day coding streak!</p>
        </div>
        <div className="flex items-center gap-2 bg-dark-800 px-4 py-2 rounded-full border border-dark-700">
           <Trophy className="text-yellow-500" size={16} />
           <span className="font-bold text-white">Level 12</span>
           <span className="text-slate-500 text-sm">| 4,250 XP</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Weekly Activity', value: '24h 12m', icon: Clock, color: 'text-blue-400', bg: 'bg-blue-400/10' },
          { label: 'Projects Completed', value: '3', icon: Target, color: 'text-brand-400', bg: 'bg-brand-400/10' },
          { label: 'Collab Sessions', value: '12', icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
          { label: 'Current Streak', value: '5 Days', icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
        ].map((stat, i) => (
          <div key={i} className="bg-dark-900 border border-dark-800 p-5 rounded-xl flex items-center gap-4 hover:border-dark-700 transition-colors">
            <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase">{stat.label}</p>
              <p className="text-xl font-bold text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Activity Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Projects */}
          <div className="bg-dark-900 border border-dark-800 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-dark-800 flex justify-between items-center">
              <h3 className="font-bold text-white flex items-center gap-2">
                <GitPullRequest size={18} className="text-brand-500"/> In Progress
              </h3>
              <button onClick={() => onChangeView(AppView.LEARN_CATALOG)} className="text-xs text-brand-400 hover:text-brand-300 font-medium">View All</button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-dark-950 border border-dark-800 p-4 rounded-lg flex items-center justify-between group hover:border-brand-500/30 transition-all cursor-pointer">
                <div>
                   <h4 className="font-bold text-slate-200 group-hover:text-brand-400 transition-colors">Build your own Docker</h4>
                   <p className="text-xs text-slate-500 mt-1">Go • Module 4/6 • Namespace Isolation</p>
                </div>
                <div className="flex items-center gap-4">
                   <div className="w-32 h-1.5 bg-dark-800 rounded-full overflow-hidden">
                      <div className="w-[65%] h-full bg-brand-500 rounded-full"></div>
                   </div>
                   <ArrowRight size={16} className="text-slate-500 group-hover:text-white" />
                </div>
              </div>
              <div className="bg-dark-950 border border-dark-800 p-4 rounded-lg flex items-center justify-between group hover:border-brand-500/30 transition-all cursor-pointer">
                <div>
                   <h4 className="font-bold text-slate-200 group-hover:text-brand-400 transition-colors">Build a SQLite Clone</h4>
                   <p className="text-xs text-slate-500 mt-1">Rust • Module 2/8 • B-Tree Implementation</p>
                </div>
                <div className="flex items-center gap-4">
                   <div className="w-32 h-1.5 bg-dark-800 rounded-full overflow-hidden">
                      <div className="w-[20%] h-full bg-yellow-500 rounded-full"></div>
                   </div>
                   <ArrowRight size={16} className="text-slate-500 group-hover:text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Activity Graph Mock */}
          <div className="bg-dark-900 border border-dark-800 rounded-xl p-6">
             <h3 className="font-bold text-white mb-4 flex items-center gap-2">
               <TrendingUp size={18} className="text-blue-500" />
               Coding Activity
             </h3>
             <div className="h-48 flex items-end justify-between gap-1 px-2">
                {[40, 65, 30, 80, 55, 90, 45, 60, 75, 50, 85, 95, 60, 40].map((h, i) => (
                   <div key={i} className="w-full bg-dark-800 rounded-t-sm relative group">
                      <div style={{ height: `${h}%` }} className="absolute bottom-0 w-full bg-brand-600/20 border-t-2 border-brand-500 group-hover:bg-brand-500/40 transition-all"></div>
                   </div>
                ))}
             </div>
             <div className="flex justify-between mt-2 text-xs text-slate-500 font-mono">
                <span>Oct 1</span>
                <span>Oct 14</span>
             </div>
          </div>
        </div>

        {/* Side Column: Friends & Deadlines */}
        <div className="space-y-6">
          
          {/* Upcoming Deadlines */}
          <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
             <h3 className="font-bold text-white mb-4 flex items-center gap-2">
               <Calendar size={18} className="text-red-400" />
               Deadlines
             </h3>
             <div className="space-y-3">
               <div className="flex gap-3 items-start">
                  <div className="bg-dark-800 w-10 h-10 rounded flex flex-col items-center justify-center shrink-0 border border-dark-700">
                     <span className="text-[10px] text-red-400 font-bold uppercase">May</span>
                     <span className="text-lg font-bold text-white leading-none">20</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">Final Semester Project</p>
                    <p className="text-xs text-slate-500">Distributed Systems</p>
                  </div>
               </div>
               <div className="flex gap-3 items-start">
                  <div className="bg-dark-800 w-10 h-10 rounded flex flex-col items-center justify-center shrink-0 border border-dark-700">
                     <span className="text-[10px] text-slate-400 font-bold uppercase">May</span>
                     <span className="text-lg font-bold text-white leading-none">25</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">System Design Quiz</p>
                    <p className="text-xs text-slate-500">CS-401</p>
                  </div>
               </div>
             </div>
          </div>

          {/* Friends Activity */}
          <div className="bg-dark-900 border border-dark-800 rounded-xl p-5">
             <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <Users size={18} className="text-indigo-400" />
                  Friends
                </h3>
                <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full">3 Online</span>
             </div>
             <div className="space-y-4">
                {[
                  { name: 'Sarah Chen', action: 'completed', target: 'HTTP Server', time: '2m ago', color: 'bg-pink-500' },
                  { name: 'Mike Ross', action: 'started', target: 'Redis Clone', time: '15m ago', color: 'bg-blue-500' },
                  { name: 'David Kim', action: 'is coding', target: 'Collab Arena', time: 'Now', color: 'bg-green-500' },
                ].map((friend, i) => (
                   <div key={i} className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${friend.color} flex items-center justify-center text-xs font-bold text-white`}>
                        {friend.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                         <p className="text-sm text-slate-300 truncate">
                           <span className="font-semibold text-white">{friend.name}</span> {friend.action}
                         </p>
                         <p className="text-xs text-slate-500 truncate">{friend.target}</p>
                      </div>
                      <span className="text-[10px] text-slate-600 whitespace-nowrap">{friend.time}</span>
                   </div>
                ))}
             </div>
             <button className="w-full mt-4 py-2 text-xs font-bold text-slate-400 bg-dark-800 rounded hover:bg-dark-700 transition-colors">
               Find Peers
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;