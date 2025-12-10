import React, { useState } from 'react';
import { AppView, Notification } from '../types';
import { 
  LayoutDashboard, 
  Code2, 
  Award, 
  MessageSquare, 
  LogOut,
  Github,
  Swords,
  Box,
  Bot,
  X,
  Menu,
  Bell,
  Check
} from 'lucide-react';

interface LayoutProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
  children: React.ReactNode;
}

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', type: 'invite', title: 'Collab Invite', message: 'Sarah invited you to "Invert Binary Tree"', timestamp: '2m ago', read: false },
  { id: '2', type: 'success', title: 'Submission Approved', message: 'Your "Redis Clone" project was approved.', timestamp: '1h ago', read: true },
];

const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNotificationClick = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const NavItem = ({ view, icon: Icon, label }: { view: AppView, icon: any, label: string }) => (
    <button
      onClick={() => onChangeView(view)}
      title={isSidebarCollapsed ? label : ''}
      className={`w-full flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
        currentView === view 
          ? 'bg-brand-600/10 text-brand-500 border-r-2 border-brand-500' 
          : 'text-slate-400 hover:bg-dark-800 hover:text-white'
      } ${isSidebarCollapsed ? 'justify-center' : ''}`}
    >
      <Icon size={20} className="shrink-0" />
      {!isSidebarCollapsed && <span>{label}</span>}
    </button>
  );

  return (
    <div className="flex h-screen bg-dark-950 text-slate-200 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${isSidebarCollapsed ? 'w-20' : 'w-64'} border-r border-dark-800 bg-dark-900 flex flex-col shadow-xl z-30 transition-all duration-300 ease-in-out shrink-0`}
      >
        <div className="p-4 h-16 flex items-center justify-between border-b border-dark-800">
          {!isSidebarCollapsed && (
            <div className="flex items-center gap-3 text-white font-bold text-xl tracking-tight overflow-hidden whitespace-nowrap">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-lg shadow-brand-500/20 shrink-0">
                <Box className="text-white" size={20} />
              </div>
              <span>CoreBlock</span>
            </div>
          )}
          {isSidebarCollapsed && (
             <div className="w-full flex justify-center">
                <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-lg shadow-brand-500/20">
                  <Box className="text-white" size={20} />
                </div>
             </div>
          )}
        </div>

        <nav className="flex-1 px-3 space-y-1 py-4 overflow-y-auto overflow-x-hidden">
          {!isSidebarCollapsed && (
            <div className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Main
            </div>
          )}
          <NavItem view={AppView.DASHBOARD} icon={LayoutDashboard} label="Overview" />
          <NavItem view={AppView.LEARN_CATALOG} icon={Code2} label="Build Your Own X" />
          <NavItem view={AppView.COLLAB_ARENA} icon={Swords} label="Collab Arena" />
          
          {!isSidebarCollapsed && (
            <div className="mt-6 px-4 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              University
            </div>
          )}
          <NavItem view={AppView.UNIVERSITY_REPO} icon={Github} label="Repositories" />
          <NavItem view={AppView.CERTIFICATION} icon={Award} label="Certifications" />
          <NavItem view={AppView.FORUM} icon={MessageSquare} label="Campus Forums" />
        </nav>

        <div className="p-4 border-t border-dark-800">
          <button className={`flex items-center gap-3 px-3 py-2 w-full text-sm font-medium text-slate-400 hover:text-red-400 transition-colors ${isSidebarCollapsed ? 'justify-center' : ''}`}>
            <LogOut size={20} />
            {!isSidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Top Navigation Bar */}
        <header className="h-16 bg-dark-900 border-b border-dark-800 flex items-center justify-between px-6 shrink-0 z-20">
           <div className="flex items-center gap-4">
             <button 
               onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
               className="p-2 hover:bg-dark-800 rounded-lg text-slate-400 hover:text-white transition-colors"
             >
               <Menu size={20} />
             </button>
             {/* Breadcrumbs or Title could go here */}
           </div>

           <div className="flex items-center gap-6">
              {/* Notifications */}
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 hover:bg-dark-800 rounded-lg text-slate-400 hover:text-white transition-colors relative"
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-dark-900"></span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-dark-800 border border-dark-700 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-3 border-b border-dark-700 flex justify-between items-center">
                      <span className="font-bold text-sm text-white">Notifications</span>
                      <span className="text-xs text-slate-500">{unreadCount} Unread</span>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center text-slate-500 text-sm">No new notifications</div>
                      ) : (
                        notifications.map(n => (
                          <div 
                            key={n.id} 
                            onClick={() => handleNotificationClick(n.id)}
                            className={`p-4 border-b border-dark-700 last:border-0 hover:bg-dark-700/50 cursor-pointer transition-colors ${!n.read ? 'bg-brand-900/10' : ''}`}
                          >
                            <div className="flex justify-between items-start mb-1">
                              <span className={`text-xs font-bold uppercase px-1.5 py-0.5 rounded ${n.type === 'invite' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-green-500/20 text-green-400'}`}>
                                {n.type}
                              </span>
                              <span className="text-[10px] text-slate-500">{n.timestamp}</span>
                            </div>
                            <h4 className={`text-sm font-semibold mb-1 ${!n.read ? 'text-white' : 'text-slate-300'}`}>{n.title}</h4>
                            <p className="text-xs text-slate-400 leading-relaxed">{n.message}</p>
                            
                            {n.type === 'invite' && (
                              <div className="mt-3 flex gap-2">
                                <button className="flex-1 bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold py-1.5 rounded transition-colors">Accept</button>
                                <button className="px-3 bg-dark-900 hover:bg-dark-950 text-slate-400 text-xs font-bold py-1.5 rounded transition-colors border border-dark-700">Dismiss</button>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User Profile */}
              <div className="flex items-center gap-3 pl-6 border-l border-dark-800">
                 <div className="text-right hidden md:block">
                    <div className="text-sm font-bold text-white">Alex Johnson</div>
                    <div className="text-xs text-slate-500">Computer Science • Year 4</div>
                 </div>
                 <div className="w-9 h-9 bg-brand-600 rounded-full flex items-center justify-center font-bold text-white shadow-lg shadow-brand-500/20">
                    AJ
                 </div>
              </div>
           </div>
        </header>

        <main className="flex-1 overflow-auto bg-dark-950 relative">
          {children}
        </main>
      </div>

      {/* Global Chatbot FAB */}
      <div className="fixed bottom-6 right-6 z-50">
        {isChatOpen ? (
          <div className="bg-dark-800 border border-dark-700 rounded-2xl shadow-2xl w-80 h-96 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-200">
            <div className="bg-brand-600 p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                 <Bot className="text-white" size={20} />
                 <span className="font-bold text-white">CoreBot AI</span>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-white/80 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
               <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-700 flex items-center justify-center shrink-0"><Bot size={14}/></div>
                  <div className="bg-dark-700 p-3 rounded-lg rounded-tl-none text-sm text-slate-200">
                    Hello! I'm your academic assistant. Ask me about your projects, code, or schedule.
                  </div>
               </div>
            </div>
            <div className="p-3 border-t border-dark-700 bg-dark-900">
               <input type="text" placeholder="Type a message..." className="w-full bg-dark-800 text-sm text-white px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all" />
            </div>
          </div>
        ) : (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="w-14 h-14 bg-brand-600 hover:bg-brand-500 rounded-full flex items-center justify-center shadow-lg shadow-brand-500/30 transition-all hover:scale-110 active:scale-95 text-white"
          >
            <Bot size={28} />
          </button>
        )}
      </div>
    </div>
  );
};

export default Layout;