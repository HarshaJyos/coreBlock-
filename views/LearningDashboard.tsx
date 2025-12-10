import React from 'react';
import { ProjectCourse } from '../types';
import { Database, Server, Cpu, Globe, TerminalSquare, Search } from 'lucide-react';

const MOCK_PROJECTS: ProjectCourse[] = [
  {
    id: 'build-http-server',
    title: 'Build your own HTTP Server',
    description: 'Learn TCP, parsing HTTP requests, and managing concurrent connections from scratch.',
    difficulty: 'Intermediate',
    tags: ['Networking', 'Backend', 'C/Rust/Go'],
    totalSteps: 8,
    icon: 'Server'
  },
  {
    id: 'build-redis',
    title: 'Build your own Redis',
    description: 'Implement the RESP protocol, command pipelining, and key-value storage mechanisms.',
    difficulty: 'Advanced',
    tags: ['Database', 'Systems', 'Performance'],
    totalSteps: 12,
    icon: 'Database'
  },
  {
    id: 'build-shell',
    title: 'Build your own Shell',
    description: 'Create a command line interface, handle signals, pipes, and process management.',
    difficulty: 'Beginner',
    tags: ['OS', 'Linux', 'Processes'],
    totalSteps: 6,
    icon: 'TerminalSquare'
  },
  {
    id: 'build-git',
    title: 'Build your own Git',
    description: 'Understand content-addressable file systems, blobs, trees, and commit objects.',
    difficulty: 'Advanced',
    tags: ['Version Control', 'Algorithms', 'FS'],
    totalSteps: 10,
    icon: 'Cpu'
  },
];

interface LearningDashboardProps {
  onSelectProject: (project: ProjectCourse) => void;
}

const LearningDashboard: React.FC<LearningDashboardProps> = ({ onSelectProject }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Project Catalog</h1>
        <p className="text-slate-400">Master programming by recreating your favorite tools from scratch.</p>
        
        <div className="mt-6 relative">
          <Search className="absolute left-3 top-3 text-slate-500" size={20} />
          <input 
            type="text" 
            placeholder="Search projects (e.g., 'Database', 'Web Server')..." 
            className="w-full pl-10 pr-4 py-3 bg-dark-800 border border-dark-700 rounded-lg focus:outline-none focus:border-brand-500 text-slate-200 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_PROJECTS.map((project) => (
          <div 
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group bg-dark-800 border border-dark-700 hover:border-brand-500/50 rounded-xl p-6 cursor-pointer transition-all hover:shadow-xl hover:shadow-brand-900/20 hover:-translate-y-1"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-dark-700 rounded-lg group-hover:bg-brand-900/30 group-hover:text-brand-400 transition-colors">
                {project.icon === 'Server' && <Server size={24} />}
                {project.icon === 'Database' && <Database size={24} />}
                {project.icon === 'Cpu' && <Globe size={24} />}
                {project.icon === 'TerminalSquare' && <TerminalSquare size={24} />}
              </div>
              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                project.difficulty === 'Beginner' ? 'bg-green-900/30 text-green-400' :
                project.difficulty === 'Intermediate' ? 'bg-yellow-900/30 text-yellow-400' :
                'bg-red-900/30 text-red-400'
              }`}>
                {project.difficulty}
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-brand-400 transition-colors">{project.title}</h3>
            <p className="text-slate-400 text-sm mb-4 line-clamp-2">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tags.map(tag => (
                <span key={tag} className="text-xs bg-dark-900 text-slate-500 px-2 py-1 rounded border border-dark-700">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearningDashboard;