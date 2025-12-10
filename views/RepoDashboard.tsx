import React, { useState } from 'react';
import { RepoSubmission, FileNode } from '../types';
import { GitBranch, FolderGit2, Search, Filter, UploadCloud, FileCode, Eye, Lock, Loader2 } from 'lucide-react';
import CodeViewer from '../components/CodeViewer';

const MOCK_FILES: FileNode[] = [
  { name: 'README.md', type: 'file', content: '# Final Project\nThis is the documentation.' },
  { name: 'src', type: 'folder', children: [
    { name: 'index.ts', type: 'file', content: 'console.log("Hello World");\n// Main entry point' },
    { name: 'utils.ts', type: 'file', content: 'export const add = (a, b) => a + b;' },
    { name: 'components', type: 'folder', children: [
      { name: 'App.tsx', type: 'file', content: 'import React from "react";\nexport const App = () => <div>App</div>;' }
    ]}
  ]},
  { name: 'package.json', type: 'file', content: '{\n  "name": "project",\n  "version": "1.0.0"\n}' }
];

const MOCK_REPOS: RepoSubmission[] = [
  { id: '1', studentName: 'Alex Johnson', projectName: 'Distributed Key-Value Store', department: 'Computer Science', year: '2024', semester: '8', status: 'Approved', repoUrl: 'uni-git/cs/2024/dkvs', submittedAt: '2024-05-12' },
  { id: '2', studentName: 'Jane Smith', projectName: 'Neural Net Visualizer', department: 'AI & DS', year: '2024', semester: '8', status: 'Pending', repoUrl: 'uni-git/ai/2024/nn-viz', submittedAt: '2024-05-15' },
];

interface RepoDashboardProps {
  onUnlockCertificate: () => void;
  isCertificateUnlocked: boolean;
}

const RepoDashboard: React.FC<RepoDashboardProps> = ({ onUnlockCertificate, isCertificateUnlocked }) => {
  const [filter, setFilter] = useState('');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Code Viewer State
  const [showCodeViewer, setShowCodeViewer] = useState(false);
  const [viewerProjectName, setViewerProjectName] = useState('');

  const handleOpenCode = (projectName: string) => {
    setViewerProjectName(projectName);
    setShowCodeViewer(true);
  };

  const handleFinalSubmit = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSubmitModal(false);
      onUnlockCertificate();
      alert("Project Submitted Successfully! You can now access your Certificate.");
    }, 1500);
  };

  return (
    <div className="p-8 h-full flex flex-col relative">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <GitBranch className="text-brand-500" />
            University Repositories
          </h1>
          <p className="text-slate-400 mt-2">Browse submitted projects by Department and Year.</p>
        </div>
        <button 
          onClick={() => setShowSubmitModal(true)}
          disabled={isCertificateUnlocked}
          className={`px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-all shadow-lg ${
            isCertificateUnlocked 
             ? 'bg-green-600/20 text-green-400 cursor-default border border-green-600/50' 
             : 'bg-brand-600 hover:bg-brand-500 text-white shadow-brand-900/20'
          }`}
        >
          {isCertificateUnlocked ? (
             <>Project Submitted <Lock size={16} className="text-green-400" /></>
          ) : (
             <> <UploadCloud size={20} /> Submit Final Project </>
          )}
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-6 h-full min-h-0">
        {/* Filters */}
        <div className="col-span-3 bg-dark-800 rounded-xl p-5 border border-dark-700 h-fit">
          <div className="flex items-center gap-2 mb-4 text-slate-200 font-semibold">
            <Filter size={18} />
            Filters
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-slate-500 uppercase font-bold mb-2">Department</label>
              <select className="w-full bg-dark-900 border border-dark-700 text-slate-300 rounded-lg p-2.5 text-sm focus:border-brand-500 outline-none">
                <option>All Departments</option>
                <option>Computer Science</option>
                <option>Information Tech</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-500 uppercase font-bold mb-2">Year</label>
              <select className="w-full bg-dark-900 border border-dark-700 text-slate-300 rounded-lg p-2.5 text-sm focus:border-brand-500 outline-none">
                <option>2024</option>
                <option>2023</option>
              </select>
            </div>
          </div>
        </div>

        {/* List */}
        <div className="col-span-9 bg-dark-800 rounded-xl border border-dark-700 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-dark-700 flex items-center gap-4 bg-dark-800/50">
            <Search className="text-slate-500" size={20} />
            <input 
              type="text" 
              placeholder="Search by student, project name..." 
              className="bg-transparent border-none focus:outline-none text-slate-200 w-full"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>

          <div className="overflow-auto flex-1 p-2">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs text-slate-500 uppercase border-b border-dark-700">
                  <th className="p-4 font-semibold">Project</th>
                  <th className="p-4 font-semibold">Student</th>
                  <th className="p-4 font-semibold">Dept / Year</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_REPOS.filter(r => r.projectName.toLowerCase().includes(filter.toLowerCase())).map(repo => (
                  <tr key={repo.id} className="group hover:bg-dark-700/30 transition-colors border-b border-dark-700/50 last:border-0">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-brand-900/20 p-2 rounded text-brand-400">
                          <FolderGit2 size={20} />
                        </div>
                        <div>
                          <div className="font-medium text-slate-200 group-hover:text-brand-400 transition-colors">{repo.projectName}</div>
                          <div className="text-xs text-slate-500 font-mono">{repo.repoUrl}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-slate-300">{repo.studentName}</td>
                    <td className="p-4 text-slate-400 text-sm">
                      <span className="block text-slate-200">{repo.department}</span>
                      <span className="text-xs">Class of {repo.year}</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                        repo.status === 'Approved' ? 'bg-green-900/20 text-green-400 border-green-900/30' : 
                        repo.status === 'Pending' ? 'bg-yellow-900/20 text-yellow-400 border-yellow-900/30' : 
                        'bg-red-900/20 text-red-400 border-red-900/30'
                      }`}>
                        {repo.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                       <button 
                         onClick={() => handleOpenCode(repo.projectName)}
                         className="flex items-center gap-2 ml-auto text-slate-400 hover:text-white text-sm font-medium px-3 py-1.5 hover:bg-dark-700 rounded-lg transition-colors"
                       >
                         <Eye size={16} /> View Code
                       </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Submit Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-dark-800 w-full max-w-lg rounded-2xl border border-dark-600 shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-dark-700">
              <h2 className="text-xl font-bold text-white">Submit Final Semester Project</h2>
              <p className="text-sm text-slate-400 mt-1">This will lock your repository for grading and generate your certificate.</p>
            </div>
            <div className="p-6 space-y-4">
               <div>
                 <label className="block text-sm font-medium text-slate-300 mb-1">Project Name</label>
                 <input type="text" className="w-full bg-dark-900 border border-dark-700 rounded-lg px-3 py-2 text-white focus:border-brand-500 outline-none" placeholder="e.g. Distributed Key-Value Store" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-300 mb-1">Repository URL (Uni-Git)</label>
                 <div className="flex">
                   <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-dark-700 bg-dark-900 text-slate-500 text-sm">
                     git.uni.edu/
                   </span>
                   <input type="text" className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-lg bg-dark-900 border border-dark-700 text-white focus:border-brand-500 outline-none" placeholder="cs/2024/alex/dkvs" />
                 </div>
               </div>
               
               <div className="border-2 border-dashed border-dark-600 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-brand-500/50 hover:bg-dark-700/20 transition-all cursor-pointer">
                  <FileCode className="text-slate-500 mb-3" size={32} />
                  <p className="text-sm text-slate-300 font-medium">Upload Project Abstract (PDF)</p>
                  <p className="text-xs text-slate-500 mt-1">Max 5MB</p>
               </div>
            </div>
            <div className="p-6 border-t border-dark-700 flex justify-end gap-3">
              <button 
                onClick={() => setShowSubmitModal(false)} 
                disabled={isSubmitting}
                className="px-4 py-2 text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button 
                onClick={handleFinalSubmit}
                disabled={isSubmitting}
                className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-medium flex items-center gap-2"
              >
                {isSubmitting ? <><Loader2 className="animate-spin" size={16} /> Submitting...</> : 'Confirm Submission'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Code Modal */}
      <CodeViewer 
        isOpen={showCodeViewer}
        onClose={() => setShowCodeViewer(false)}
        projectName={viewerProjectName}
        files={MOCK_FILES}
      />
    </div>
  );
};

export default RepoDashboard;