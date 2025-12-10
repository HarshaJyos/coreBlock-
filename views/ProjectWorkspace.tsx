import React, { useState, useEffect } from 'react';
import { ProjectCourse, ForumPost, CommitLog, TechStack } from '../types';
import { generateStepDetails, simulateTestRun, getAiAssistance } from '../services/geminiService';
import Terminal from '../components/Terminal';
import { 
  ChevronRight, CheckCircle2, Circle, ArrowLeft, Loader2, Copy, 
  BookOpen, Terminal as TerminalIcon, MessageSquare, GitCommit, Send, User, Bot,
  Settings, Users, Layers
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface WorkspaceProps {
  project: ProjectCourse;
  onBack: () => void;
}

type Tab = 'guide' | 'console' | 'forum' | 'commits' | 'team';

const ProjectWorkspace: React.FC<WorkspaceProps> = ({ project, onBack }) => {
  // Config State
  const [techStack, setTechStack] = useState<TechStack | null>(null);

  const [currentStep, setCurrentStep] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>('guide');
  
  // Data State
  const [loadingContent, setLoadingContent] = useState(false);
  const [stepData, setStepData] = useState<{title: string, content: string} | null>(null);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  
  // Simulation State
  const [userCodeInput, setUserCodeInput] = useState('');
  const [testStatus, setTestStatus] = useState<'idle' | 'running' | 'success' | 'failure'>('idle');
  const [testOutput, setTestOutput] = useState('');
  
  // Forum State
  const [forumInput, setForumInput] = useState('');
  const [forumPosts, setForumPosts] = useState<ForumPost[]>([
    { id: '1', author: 'System', role: 'AI', content: `Welcome to the ${project.title} workspace! I'm here to help if you get stuck on any module.`, timestamp: 'Just now' }
  ]);
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Commits State (Mock)
  const [commits, setCommits] = useState<CommitLog[]>([]);

  useEffect(() => {
    if (techStack) {
      loadStep(currentStep);
    }
  }, [currentStep, techStack]);

  const loadStep = async (step: number) => {
    setLoadingContent(true);
    setActiveTab('guide'); 
    setTestStatus('idle');
    setTestOutput('');
    
    // Pass tech stack to prompt for tailored instructions
    const data = await generateStepDetails(`${project.title} (using ${techStack})`, step);
    setStepData(data);
    setLoadingContent(false);
  };

  const handleRunTests = async () => {
    setActiveTab('console');
    setTestStatus('running');
    
    const newCommit: CommitLog = {
      id: Math.random().toString(36).substr(2, 9),
      message: `Step ${currentStep}: Implementation Attempt`,
      hash: Math.random().toString(16).substr(2, 7),
      timestamp: new Date().toLocaleTimeString(),
      status: 'Success' 
    };

    setTimeout(async () => {
      const result = await simulateTestRun(project.title, currentStep, userCodeInput || "User clicked run.");
      setTestOutput(result.output);
      
      if (result.passed) {
        setTestStatus('success');
        if (!completedSteps.includes(currentStep)) {
          setCompletedSteps([...completedSteps, currentStep]);
        }
        newCommit.status = 'Success';
      } else {
        setTestStatus('failure');
        newCommit.status = 'Failed';
      }
      setCommits([newCommit, ...commits]);
    }, 2000);
  };

  const handleForumSubmit = async () => {
    if (!forumInput.trim()) return;

    const userMsg: ForumPost = {
      id: Date.now().toString(),
      author: 'You',
      role: 'Student',
      content: forumInput,
      timestamp: 'Just now'
    };

    setForumPosts(prev => [...prev, userMsg]);
    setForumInput('');
    setIsAiThinking(true);

    const context = `Project: ${project.title}. Stack: ${techStack}. Step ${currentStep}: ${stepData?.title}.`;
    const aiResponse = await getAiAssistance(context, userMsg.content);

    const aiMsg: ForumPost = {
      id: (Date.now() + 1).toString(),
      author: 'CoreBlock AI',
      role: 'AI',
      content: aiResponse,
      timestamp: 'Just now'
    };

    setForumPosts(prev => [...prev, aiMsg]);
    setIsAiThinking(false);
  };

  // --------------------------------------------------------------------------------
  // TECH STACK SELECTION VIEW
  // --------------------------------------------------------------------------------
  if (!techStack) {
    return (
      <div className="h-full flex flex-col bg-dark-950 text-white">
        <div className="p-4 border-b border-dark-800">
           <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white">
             <ArrowLeft size={16} /> Back to Catalog
           </button>
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
           <div className="max-w-4xl w-full">
              <h1 className="text-3xl font-bold mb-2">Initialize Project</h1>
              <p className="text-slate-400 mb-8 text-lg">Select your technology stack for <span className="text-brand-400 font-semibold">{project.title}</span>.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {(['Node.js', 'Go', 'Rust', 'Python', 'C++'] as TechStack[]).map((stack) => (
                    <button 
                      key={stack}
                      onClick={() => setTechStack(stack)}
                      className="bg-dark-900 border border-dark-800 rounded-xl p-6 text-left hover:border-brand-500 hover:bg-dark-800 transition-all group"
                    >
                       <div className="flex justify-between items-start mb-4">
                          <div className="p-3 bg-dark-950 rounded-lg group-hover:bg-brand-900/20 group-hover:text-brand-500 transition-colors">
                            <Layers size={24} />
                          </div>
                          <Circle className="text-dark-700 group-hover:text-brand-500" size={20} />
                       </div>
                       <h3 className="font-bold text-xl mb-1">{stack}</h3>
                       <p className="text-sm text-slate-500">Recommended for this project type.</p>
                    </button>
                 ))}
              </div>
           </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------------
  // MAIN WORKSPACE VIEW
  // --------------------------------------------------------------------------------
  return (
    <div className="flex h-full flex-col bg-dark-900">
      {/* Top Header */}
      <div className="h-14 bg-dark-900 border-b border-dark-800 flex items-center px-4 justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-dark-800 rounded-lg text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={18} />
          </button>
          <div>
             <h2 className="text-sm font-bold text-slate-200">{project.title}</h2>
             <div className="flex items-center gap-2 text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
               <span className="bg-dark-800 px-1.5 py-0.5 rounded border border-dark-700 text-brand-400">{techStack}</span>
               <span>Module {currentStep} / {project.totalSteps}</span>
             </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleRunTests}
            disabled={testStatus === 'running'}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
              testStatus === 'running' 
               ? 'bg-dark-700 text-slate-500' 
               : 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-900/20'
            }`}
          >
            {testStatus === 'running' ? <Loader2 size={14} className="animate-spin" /> : <GitCommit size={14} />}
            Commit & Test
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Curriculum */}
        <div className="w-64 bg-dark-950 border-r border-dark-800 overflow-y-auto shrink-0 p-2 hidden md:flex flex-col">
           <div className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Curriculum</div>
           <div className="space-y-1 flex-1">
             {Array.from({ length: project.totalSteps }).map((_, i) => {
               const stepNum = i + 1;
               const isCompleted = completedSteps.includes(stepNum);
               const isActive = currentStep === stepNum;
               
               return (
                 <button 
                   key={stepNum}
                   onClick={() => setCurrentStep(stepNum)}
                   disabled={stepNum > Math.max(...completedSteps, 0) + 1}
                   className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all text-left ${
                     isActive ? 'bg-dark-800 text-brand-400 border border-dark-700 shadow-sm' : 
                     isCompleted ? 'text-slate-400 hover:bg-dark-800/50' : 
                     'text-dark-600 cursor-not-allowed'
                   }`}
                 >
                    {isCompleted ? <CheckCircle2 size={16} className="text-brand-600 shrink-0" /> : <Circle size={16} className="shrink-0" />}
                    <span className="truncate">Step {stepNum}</span>
                 </button>
               )
             })}
           </div>
           
           <div className="p-3 bg-dark-900 rounded-lg border border-dark-800 mt-2">
             <div className="text-xs text-slate-500 mb-1">Repo URL</div>
             <div className="flex items-center gap-2 text-xs font-mono text-slate-300 bg-dark-950 p-2 rounded border border-dark-800">
                <span className="truncate">git.coreblock.io/{project.id}</span>
                <Copy size={10} className="cursor-pointer hover:text-white" />
             </div>
           </div>
        </div>

        {/* Center: Main Content with Tabs */}
        <div className="flex-1 flex flex-col min-w-0 bg-dark-900">
          
          {/* Tab Navigation */}
          <div className="flex border-b border-dark-800 px-4 bg-dark-900 shrink-0">
            {[
              { id: 'guide', icon: BookOpen, label: 'Guide' },
              { id: 'console', icon: TerminalIcon, label: 'Console' },
              { id: 'forum', icon: MessageSquare, label: 'Discussion' },
              { id: 'commits', icon: GitCommit, label: 'History' },
              { id: 'team', icon: Users, label: 'Team' },
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === tab.id ? 'border-brand-500 text-white' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
              >
                <tab.icon size={16} /> {tab.label}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-hidden relative">
            
            {/* TAB: GUIDE */}
            {activeTab === 'guide' && (
              <div className="absolute inset-0 overflow-y-auto p-8">
                 {loadingContent ? (
                   <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-3">
                     <Loader2 className="animate-spin" size={32} />
                     <p>Generating Curriculum for {techStack}...</p>
                   </div>
                 ) : (
                   <div className="max-w-3xl mx-auto pb-20">
                     <div className="mb-6">
                       <h1 className="text-3xl font-bold text-white mb-6">{stepData?.title}</h1>
                       <div className="prose prose-invert prose-headings:text-slate-200 prose-p:text-slate-400 prose-code:text-brand-300 prose-pre:bg-dark-950 prose-pre:border prose-pre:border-dark-700 max-w-none">
                         <ReactMarkdown>{stepData?.content || ''}</ReactMarkdown>
                       </div>
                     </div>

                     <div className="mt-12 bg-dark-800/50 rounded-xl border border-dark-700 p-6">
                       <label className="block text-sm font-bold text-slate-200 mb-2">Development Scratchpad ({techStack})</label>
                       <p className="text-xs text-slate-500 mb-4">Paste your {techStack} solution code here.</p>
                       <textarea 
                          value={userCodeInput}
                          onChange={(e) => setUserCodeInput(e.target.value)}
                          placeholder={`// Write your ${techStack} implementation...`}
                          className="w-full h-48 bg-dark-950 border border-dark-700 rounded-lg p-4 text-sm font-mono text-slate-200 focus:border-brand-500 focus:outline-none resize-none"
                       ></textarea>
                       <div className="mt-4 flex justify-end">
                         <button onClick={handleRunTests} className="text-sm font-medium text-brand-400 hover:text-brand-300 flex items-center gap-1">
                           Push to Remote <ChevronRight size={14} />
                         </button>
                       </div>
                     </div>
                   </div>
                 )}
              </div>
            )}

            {/* TAB: CONSOLE */}
            {activeTab === 'console' && (
              <div className="absolute inset-0 p-4 bg-dark-950 flex flex-col">
                <div className="flex-1 mb-4">
                  <Terminal output={testOutput} status={testStatus} />
                </div>
                {testStatus === 'success' && (
                   <div className="bg-green-900/20 border border-green-900/50 p-4 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-green-500/20 p-2 rounded-full text-green-400">
                          <CheckCircle2 size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-green-400">Module Passed</h4>
                          <p className="text-sm text-green-400/70">You are ready to move to the next step.</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setCurrentStep(prev => prev + 1);
                          setUserCodeInput('');
                        }}
                        className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium text-sm"
                      >
                        Next Module
                      </button>
                   </div>
                )}
              </div>
            )}

            {/* TAB: FORUM */}
            {activeTab === 'forum' && (
              <div className="absolute inset-0 flex flex-col bg-dark-900">
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {forumPosts.map((post) => (
                    <div key={post.id} className={`flex gap-4 ${post.role === 'Student' ? 'flex-row-reverse' : ''}`}>
                       <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                         post.role === 'AI' ? 'bg-brand-600' : 'bg-dark-700'
                       }`}>
                         {post.role === 'AI' ? <Bot size={16} /> : <User size={16} />}
                       </div>
                       <div className={`max-w-[80%] rounded-2xl p-4 ${
                         post.role === 'Student' ? 'bg-brand-900/20 text-brand-100 rounded-tr-none' : 'bg-dark-800 text-slate-300 rounded-tl-none'
                       }`}>
                         <div className="flex items-center gap-2 mb-1">
                           <span className="text-xs font-bold">{post.author}</span>
                           <span className="text-[10px] opacity-50">{post.timestamp}</span>
                         </div>
                         <div className="text-sm leading-relaxed prose prose-invert">
                           <ReactMarkdown>{post.content}</ReactMarkdown>
                         </div>
                       </div>
                    </div>
                  ))}
                  {isAiThinking && (
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center shrink-0">
                         <Loader2 size={16} className="animate-spin" />
                      </div>
                      <div className="text-sm text-slate-500 py-2">CoreBot AI is typing...</div>
                    </div>
                  )}
                </div>
                <div className="p-4 border-t border-dark-800 bg-dark-900">
                  <div className="relative">
                    <input 
                      type="text" 
                      value={forumInput}
                      onChange={(e) => setForumInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleForumSubmit()}
                      placeholder="Ask a question about this step..."
                      className="w-full bg-dark-800 border border-dark-700 rounded-xl pl-4 pr-12 py-3 text-sm text-white focus:border-brand-500 focus:outline-none"
                    />
                    <button 
                      onClick={handleForumSubmit}
                      disabled={!forumInput.trim() || isAiThinking}
                      className="absolute right-2 top-2 p-1.5 bg-brand-600 text-white rounded-lg hover:bg-brand-500 disabled:opacity-50 transition-colors"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: TEAM (COLLABORATION) */}
            {activeTab === 'team' && (
               <div className="absolute inset-0 p-8 overflow-y-auto">
                 <h2 className="text-xl font-bold text-white mb-6">Project Collaborators</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-dark-800 border border-dark-700 p-5 rounded-xl flex items-center gap-4">
                       <div className="w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center font-bold text-white text-lg">Y</div>
                       <div>
                          <p className="font-bold text-white">You</p>
                          <p className="text-xs text-brand-400">Owner • Online</p>
                       </div>
                    </div>
                    
                    {/* Placeholder for inviting friends */}
                    <button className="border-2 border-dashed border-dark-700 p-5 rounded-xl flex flex-col items-center justify-center text-slate-500 hover:border-brand-500 hover:text-brand-500 transition-all">
                       <Users size={24} className="mb-2" />
                       <span className="font-medium">Invite Collaborator</span>
                    </button>
                 </div>
                 
                 <div className="mt-8">
                    <h3 className="font-bold text-white mb-4">Activity Log</h3>
                    <div className="space-y-4">
                       <div className="flex gap-3 text-sm text-slate-400">
                          <span className="text-slate-600">10:42 AM</span>
                          <span>You initialized the project using <span className="text-brand-400 font-mono">{techStack}</span>.</span>
                       </div>
                    </div>
                 </div>
               </div>
            )}

            {/* TAB: COMMITS */}
            {activeTab === 'commits' && (
              <div className="absolute inset-0 p-6 overflow-y-auto">
                <h3 className="text-lg font-bold text-white mb-6">Submission History</h3>
                <div className="space-y-4">
                  {commits.length === 0 ? (
                    <div className="text-center py-10 text-slate-500 border border-dashed border-dark-700 rounded-xl">
                      <GitCommit className="mx-auto mb-2 opacity-50" size={32} />
                      <p>No code pushes yet.</p>
                    </div>
                  ) : (
                    commits.map((commit) => (
                      <div key={commit.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full mt-1.5 ${commit.status === 'Success' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                          <div className="w-0.5 flex-1 bg-dark-700 my-1"></div>
                        </div>
                        <div className="pb-6">
                           <div className="bg-dark-800 border border-dark-700 rounded-lg p-3 min-w-[300px]">
                             <div className="flex justify-between items-start mb-1">
                               <span className="font-mono text-xs text-brand-400">{commit.hash}</span>
                               <span className="text-xs text-slate-500">{commit.timestamp}</span>
                             </div>
                             <div className="font-medium text-sm text-slate-200">{commit.message}</div>
                             <div className={`mt-2 text-xs font-bold ${commit.status === 'Success' ? 'text-green-500' : 'text-red-500'}`}>
                               CI Pipeline: {commit.status}
                             </div>
                           </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectWorkspace;