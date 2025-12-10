import React, { useState } from 'react';
import { CollabSession, CollabProblem, Friend } from '../types';
import { Swords, Clock, Zap, Cpu, MessageSquare, ChevronRight, Play, Search, Users, Plus, Check, Loader2, ArrowLeft, BookOpen, UserPlus } from 'lucide-react';
import Terminal from '../components/Terminal';
import ReactMarkdown from 'react-markdown';

// --- MOCK DATA ---

const MOCK_PROBLEMS: CollabProblem[] = [
  { id: 'p1', title: 'Invert Binary Tree', difficulty: 'Easy', activeUsers: 45, tags: ['Tree', 'DFS', 'BFS'], description: 'Given the root of a binary tree, invert the tree, and return its root.\n\n**Example 1:**\n\nInput: root = [4,2,7,1,3,6,9]\nOutput: [4,7,2,9,6,3,1]' },
  { id: 'p2', title: 'LRU Cache', difficulty: 'Medium', activeUsers: 120, tags: ['Design', 'Hash Table', 'Linked List'], description: 'Design a data structure that follows the constraints of a **Least Recently Used (LRU) cache**.\n\nImplement the `LRUCache` class.' },
  { id: 'p3', title: 'Merge k Sorted Lists', difficulty: 'Hard', activeUsers: 8, tags: ['Linked List', 'Divide & Conquer', 'Heap'], description: 'You are given an array of `k` linked-lists `lists`, each linked-list is sorted in ascending order.\n\nMerge all the linked-lists into one sorted linked-list and return it.' },
];

const MOCK_FRIENDS: Friend[] = [
  { id: 'f1', name: 'Sarah Chen', status: 'Online', avatar: 'SC' },
  { id: 'f2', name: 'Mike Ross', status: 'In Session', avatar: 'MR' },
  { id: 'f3', name: 'David Kim', status: 'Offline', avatar: 'DK' },
  { id: 'f4', name: 'Emily Blunt', status: 'Online', avatar: 'EB' },
];

const CollabArena: React.FC = () => {
  const [view, setView] = useState<'CATALOG' | 'SESSION'>('CATALOG');
  const [selectedProblem, setSelectedProblem] = useState<CollabProblem | null>(null);
  const [activeSession, setActiveSession] = useState<CollabSession | null>(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [invitedFriends, setInvitedFriends] = useState<string[]>([]);
  
  // Session State
  const [code, setCode] = useState('// Write your solution here\n');
  const [activeTab, setActiveTab] = useState<'Code' | 'Opponent'>('Code');

  // --- ACTIONS ---

  const handleStartSolo = (problem: CollabProblem) => {
    setSelectedProblem(problem);
    initializeSession(problem, []);
  };

  const handleStartWithFriends = (problem: CollabProblem) => {
    setSelectedProblem(problem);
    setShowInviteModal(true);
    setInvitedFriends([]);
  };

  const handleInvite = (friendId: string) => {
    if (invitedFriends.includes(friendId)) {
      setInvitedFriends(invitedFriends.filter(id => id !== friendId));
    } else {
      setInvitedFriends([...invitedFriends, friendId]);
    }
  };

  const confirmInvitesAndStart = () => {
    if (!selectedProblem) return;
    
    // Simulate sending notifications
    // In a real app, this would trigger a backend event
    
    const participants = invitedFriends.map(fid => {
      const f = MOCK_FRIENDS.find(friend => friend.id === fid);
      return {
        name: f?.name || 'Unknown',
        avatar: f?.avatar || '?',
        status: 'Idle',
        timeSpent: '00m 00s',
        complexity: '-',
        linesOfCode: 0,
        isCurrentUser: false
      };
    });

    initializeSession(selectedProblem, participants as any);
    setShowInviteModal(false);
  };

  const initializeSession = (problem: CollabProblem, otherParticipants: any[]) => {
    const newSession: CollabSession = {
      id: `session-${Date.now()}`,
      problem: problem,
      startTime: new Date().toISOString(),
      status: 'Active',
      participants: [
        { name: 'You', avatar: 'ME', status: 'Coding', timeSpent: '00m 00s', complexity: '-', linesOfCode: 0, isCurrentUser: true },
        ...otherParticipants
      ]
    };
    setActiveSession(newSession);
    setCode(`// Solution for ${problem.title}\nfunction solve() {\n  \n}`);
    setView('SESSION');
  };

  // --- RENDERERS ---

  if (view === 'CATALOG') {
    return (
      <div className="h-full flex flex-col p-8 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Swords className="text-brand-500" size={32} />
              Collab Arena
            </h1>
            <p className="text-slate-400 mt-2">Challenge yourself or compete with peers in real-time coding battles.</p>
          </div>
          <div className="flex gap-4">
             <div className="bg-dark-800 border border-dark-700 rounded-lg flex items-center px-4 py-2 gap-2 text-slate-400">
               <Users size={18} />
               <span className="font-bold text-white">342</span>
               <span className="text-xs">Online Coders</span>
             </div>
          </div>
        </div>

        <div className="bg-dark-900 border border-dark-800 rounded-xl overflow-hidden flex flex-col flex-1 min-h-0">
          <div className="p-4 border-b border-dark-800 flex gap-4 bg-dark-900 sticky top-0 z-10">
             <div className="relative flex-1">
               <Search className="absolute left-3 top-3 text-slate-500" size={20} />
               <input 
                 type="text" 
                 placeholder="Search problems..." 
                 className="w-full bg-dark-950 border border-dark-800 rounded-lg pl-10 pr-4 py-2.5 text-slate-200 focus:outline-none focus:border-brand-500 transition-all"
               />
             </div>
             <select className="bg-dark-950 border border-dark-800 rounded-lg px-4 py-2 text-slate-300 focus:outline-none focus:border-brand-500">
               <option>All Difficulties</option>
               <option>Easy</option>
               <option>Medium</option>
               <option>Hard</option>
             </select>
          </div>

          <div className="overflow-y-auto flex-1 p-2">
             <table className="w-full text-left border-collapse">
               <thead className="text-xs text-slate-500 uppercase font-semibold sticky top-0 bg-dark-900">
                 <tr>
                   <th className="p-4">Problem</th>
                   <th className="p-4">Difficulty</th>
                   <th className="p-4">Active</th>
                   <th className="p-4 text-right">Action</th>
                 </tr>
               </thead>
               <tbody className="text-sm">
                 {MOCK_PROBLEMS.map(problem => (
                   <tr key={problem.id} className="border-b border-dark-800 hover:bg-dark-800/50 transition-colors group">
                     <td className="p-4">
                       <div className="font-bold text-slate-200 group-hover:text-brand-400 transition-colors">{problem.title}</div>
                       <div className="flex gap-2 mt-1">
                         {problem.tags.map(tag => (
                           <span key={tag} className="text-[10px] bg-dark-950 border border-dark-800 px-1.5 py-0.5 rounded text-slate-500">{tag}</span>
                         ))}
                       </div>
                     </td>
                     <td className="p-4">
                       <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                         problem.difficulty === 'Easy' ? 'bg-green-500/10 text-green-400' : 
                         problem.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' : 
                         'bg-red-500/10 text-red-400'
                       }`}>
                         {problem.difficulty}
                       </span>
                     </td>
                     <td className="p-4 text-slate-400 flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                       {problem.activeUsers}
                     </td>
                     <td className="p-4 text-right">
                       <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => handleStartSolo(problem)}
                            className="px-4 py-2 rounded-lg bg-dark-800 hover:bg-dark-700 text-slate-300 font-medium transition-colors border border-dark-700"
                          >
                            Solve Solo
                          </button>
                          <button 
                            onClick={() => handleStartWithFriends(problem)}
                            className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold transition-colors shadow-lg shadow-brand-900/20 flex items-center gap-2"
                          >
                            <Users size={16} /> with Friends
                          </button>
                       </div>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        </div>

        {/* Invite Modal */}
        {showInviteModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-dark-800 w-full max-w-md rounded-2xl border border-dark-600 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
              <div className="p-5 border-b border-dark-700 bg-dark-900">
                <h2 className="text-xl font-bold text-white">Invite Friends</h2>
                <p className="text-sm text-slate-400 mt-1">Challenge them to <span className="text-brand-400">{selectedProblem?.title}</span></p>
              </div>
              
              <div className="p-4 overflow-y-auto flex-1 space-y-2">
                 {MOCK_FRIENDS.map(friend => (
                   <div 
                     key={friend.id} 
                     onClick={() => friend.status === 'Online' && handleInvite(friend.id)}
                     className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                       invitedFriends.includes(friend.id) 
                         ? 'bg-brand-900/20 border-brand-500/50' 
                         : friend.status !== 'Online'
                           ? 'bg-dark-900/50 border-transparent opacity-50 cursor-not-allowed'
                           : 'bg-dark-900 border-dark-700 hover:border-dark-500'
                     }`}
                   >
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center font-bold text-slate-300 border border-dark-700">
                            {friend.avatar}
                         </div>
                         <div>
                            <div className="font-bold text-slate-200">{friend.name}</div>
                            <div className={`text-xs flex items-center gap-1 ${friend.status === 'Online' ? 'text-green-400' : 'text-slate-500'}`}>
                               <div className={`w-1.5 h-1.5 rounded-full ${friend.status === 'Online' ? 'bg-green-500' : 'bg-slate-500'}`}></div>
                               {friend.status}
                            </div>
                         </div>
                      </div>
                      {invitedFriends.includes(friend.id) ? (
                        <div className="bg-brand-500 text-white p-1 rounded-full"><Check size={14} /></div>
                      ) : (
                        <div className={`p-1 rounded-full border border-dark-600 ${friend.status === 'Online' ? 'text-slate-400' : 'text-dark-700'}`}><Plus size={14} /></div>
                      )}
                   </div>
                 ))}
              </div>

              <div className="p-5 border-t border-dark-700 bg-dark-900 flex justify-end gap-3">
                <button 
                  onClick={() => setShowInviteModal(false)}
                  className="px-4 py-2 text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmInvitesAndStart}
                  disabled={invitedFriends.length === 0}
                  className="px-5 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  Send Invites & Start
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- SESSION VIEW ---
  
  if (!activeSession) return null;

  return (
    <div className="h-full flex flex-col bg-dark-950">
      
      {/* Session Header */}
      <div className="h-16 bg-dark-900 border-b border-dark-800 flex items-center justify-between px-6 shrink-0">
         <div className="flex items-center gap-4">
            <button onClick={() => setView('CATALOG')} className="p-2 hover:bg-dark-800 rounded-lg text-slate-500 hover:text-white">
               <ArrowLeft size={20} />
            </button>
            <div className="h-8 w-px bg-dark-700"></div>
            <div>
               <h2 className="font-bold text-white text-lg">{activeSession.problem.title}</h2>
               <div className="flex items-center gap-2 text-xs text-slate-500">
                 <span className="flex items-center gap-1 text-brand-400"><Clock size={12}/> 04:21</span>
                 <span>•</span>
                 <span className="bg-dark-800 px-1.5 py-0.5 rounded text-slate-400 border border-dark-700">{activeSession.problem.difficulty}</span>
               </div>
            </div>
         </div>
         <div className="flex items-center gap-3">
             <button className="bg-dark-800 hover:bg-dark-700 text-slate-300 px-4 py-2 rounded-lg text-sm font-medium border border-dark-700 flex items-center gap-2">
                <UserPlus size={16} /> Invite
             </button>
             <button className="bg-brand-600 hover:bg-brand-500 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-lg shadow-brand-900/20 flex items-center gap-2">
                <Play size={16} fill="currentColor" /> Submit
             </button>
         </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        
        {/* Left: Problem Statement Panel */}
        <div className="w-1/3 min-w-[300px] max-w-[500px] bg-dark-900 border-r border-dark-800 flex flex-col">
           <div className="flex items-center gap-2 px-4 py-3 border-b border-dark-800 text-sm font-bold text-slate-300 bg-dark-950">
              <BookOpen size={16} className="text-brand-500" /> Description
           </div>
           <div className="flex-1 overflow-y-auto p-6">
              <div className="prose prose-invert prose-sm max-w-none prose-headings:text-slate-200 prose-p:text-slate-400 prose-code:text-brand-300 prose-pre:bg-dark-950 prose-pre:border prose-pre:border-dark-800">
                 <ReactMarkdown>{activeSession.problem.description}</ReactMarkdown>
              </div>
              <div className="mt-8 pt-6 border-t border-dark-800">
                 <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Tags</h4>
                 <div className="flex flex-wrap gap-2">
                    {activeSession.problem.tags.map(tag => (
                       <span key={tag} className="text-xs bg-dark-800 text-slate-400 px-2 py-1 rounded border border-dark-700">
                          {tag}
                       </span>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Middle: Coding Area */}
        <div className="flex-1 flex flex-col min-w-0 border-r border-dark-800">
           <div className="flex items-center bg-dark-900 border-b border-dark-800">
              <button 
                onClick={() => setActiveTab('Code')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'Code' ? 'border-brand-500 text-white bg-dark-800' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
              >
                My Solution
              </button>
              {activeSession.participants.filter(p => !p.isCurrentUser).map((p, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveTab('Opponent')}
                  className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'Opponent' ? 'border-brand-500 text-white bg-dark-800' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
                >
                  <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                  Spectate: {p.name}
                </button>
              ))}
           </div>
           
           <div className="flex-1 bg-dark-950 relative">
              <textarea 
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-full bg-transparent p-6 font-mono text-sm text-slate-300 focus:outline-none resize-none leading-relaxed"
                spellCheck={false}
              />
              {activeTab === 'Opponent' && (
                 <div className="absolute top-20 left-40 flex items-center gap-2 bg-pink-500/20 px-2 py-0.5 rounded text-xs text-pink-400 border border-pink-500/50 animate-pulse">
                    Spectating live...
                 </div>
              )}
           </div>

           <div className="h-40 border-t border-dark-800 bg-dark-900 flex flex-col">
              <div className="px-4 py-2 border-b border-dark-800 text-xs font-bold text-slate-500 uppercase bg-dark-950">Console Output</div>
              <div className="flex-1 p-4 font-mono text-xs text-slate-400 overflow-y-auto">
                 <div className="mb-2">
                    <span className="text-slate-600">$</span> run test
                 </div>
                 <div className="pl-4 border-l-2 border-dark-700">
                    Test Case 1: <span className="text-green-400">PASSED</span> (4ms)<br/>
                    Test Case 2: <span className="text-green-400">PASSED</span> (2ms)<br/>
                    Test Case 3: <span className="text-red-400">FAILED</span> - Expected '4', got 'null'
                 </div>
              </div>
           </div>
        </div>

        {/* Right: Social Panel */}
        <div className="w-72 bg-dark-900 flex flex-col shrink-0">
           
           {/* Leaderboard */}
           <div className="flex-1 overflow-y-auto p-4 border-b border-dark-800">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                 <Zap size={14} className="text-yellow-500"/> Participants
              </h3>
              <div className="space-y-3">
                 {activeSession.participants.map((p, i) => (
                    <div key={i} className={`bg-dark-800 rounded-lg p-3 border ${p.isCurrentUser ? 'border-brand-500/30 bg-brand-900/5' : 'border-dark-700'}`}>
                       <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                             <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white uppercase">{p.avatar}</div>
                             <span className="font-bold text-sm text-slate-200">{p.name} {p.isCurrentUser && '(You)'}</span>
                          </div>
                          <span className="text-[10px] bg-yellow-500/20 text-yellow-400 px-1.5 py-0.5 rounded border border-yellow-500/30">Coding</span>
                       </div>
                       
                       <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="bg-dark-900 p-1.5 rounded text-slate-400">
                             <span className="block text-[9px] uppercase font-bold opacity-50">Time</span>
                             {p.timeSpent}
                          </div>
                          <div className="bg-dark-900 p-1.5 rounded text-slate-400">
                             <span className="block text-[9px] uppercase font-bold opacity-50">Lines</span>
                             {p.linesOfCode || 42}
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           {/* Session Chat */}
           <div className="h-1/3 flex flex-col min-h-[200px]">
              <div className="p-3 border-b border-dark-800 text-xs font-bold text-slate-500 uppercase bg-dark-950">Room Chat</div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-dark-900">
                 <div className="text-xs text-slate-400">
                    <span className="font-bold text-pink-400">Sarah:</span> Has anyone figured out the edge case for empty tree?
                 </div>
                 <div className="text-xs text-slate-400">
                    <span className="font-bold text-brand-400">You:</span> Checking right now.
                 </div>
              </div>
              <div className="p-3 bg-dark-950 border-t border-dark-800">
                 <input type="text" placeholder="Send message..." className="w-full bg-dark-900 border border-dark-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500" />
              </div>
           </div>

        </div>
      </div>
    </div>
  );
};

export default CollabArena;