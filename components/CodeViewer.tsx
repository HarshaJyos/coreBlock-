import React, { useState } from 'react';
import { FileNode } from '../types';
import { X, Folder, FileCode, ChevronRight, ChevronDown } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeViewerProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  files: FileNode[];
}

const CodeViewer: React.FC<CodeViewerProps> = ({ isOpen, onClose, projectName, files }) => {
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);

  if (!isOpen) return null;

  const FileTreeItem: React.FC<{ node: FileNode; depth?: number }> = ({ node, depth = 0 }) => {
    const [expanded, setExpanded] = useState(false);
    
    return (
      <div className="select-none">
        <div 
          className={`flex items-center gap-1 py-1 px-2 cursor-pointer hover:bg-dark-700 ${selectedFile === node ? 'bg-brand-900/30 text-brand-400' : 'text-slate-400'}`}
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
          onClick={() => {
            if (node.type === 'folder') setExpanded(!expanded);
            else setSelectedFile(node);
          }}
        >
          {node.type === 'folder' && (
            expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
          )}
          {node.type === 'folder' ? <Folder size={14} className="text-blue-400" /> : <FileCode size={14} className="text-yellow-500" />}
          <span className="text-sm truncate">{node.name}</span>
        </div>
        {node.type === 'folder' && expanded && node.children && (
          <div>
            {node.children.map((child, idx) => (
              <FileTreeItem key={idx} node={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-dark-900 w-full max-w-5xl h-[80vh] rounded-xl border border-dark-700 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-dark-700 bg-dark-800">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm text-slate-400">Viewing Repository:</span>
            <span className="font-bold text-white">{projectName}</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-dark-700 rounded-full text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-64 border-r border-dark-700 bg-dark-900 overflow-y-auto py-2">
            {files.map((file, idx) => (
              <FileTreeItem key={idx} node={file} />
            ))}
          </div>

          {/* Code Area */}
          <div className="flex-1 bg-dark-950 overflow-auto">
            {selectedFile ? (
              <div>
                 <div className="px-4 py-2 border-b border-dark-800 text-xs font-mono text-slate-500 bg-dark-900/50 sticky top-0">
                    {selectedFile.name}
                 </div>
                 <SyntaxHighlighter 
                    language="typescript" 
                    style={vscDarkPlus}
                    customStyle={{ background: 'transparent', margin: 0, padding: '1.5rem' }}
                    showLineNumbers={true}
                 >
                    {selectedFile.content || '// Binary file or empty'}
                 </SyntaxHighlighter>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-600">
                <FileCode size={48} className="mb-4 opacity-50" />
                <p>Select a file to view code</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeViewer;