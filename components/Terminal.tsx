import React from 'react';

interface TerminalProps {
  output: string;
  status: 'idle' | 'running' | 'success' | 'failure';
}

const Terminal: React.FC<TerminalProps> = ({ output, status }) => {
  return (
    <div className="bg-dark-900 rounded-lg border border-dark-700 font-mono text-sm shadow-inner flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-dark-800 border-b border-dark-700">
        <span className="text-xs text-slate-400">Terminal - Output</span>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
        </div>
      </div>
      <div className="p-4 overflow-auto flex-1 text-slate-300 whitespace-pre-wrap leading-relaxed">
        {status === 'idle' && <span className="text-slate-500">$ Waiting for test run...</span>}
        {status === 'running' && (
           <div className="flex items-center gap-2 text-yellow-400">
             <span className="animate-pulse">▶ Running tests...</span>
           </div>
        )}
        {(status === 'success' || status === 'failure') && (
          <>
            <div>{output}</div>
            <div className={`mt-4 font-bold ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}>
              {status === 'success' ? '✔ TESTS PASSED' : '✖ TESTS FAILED'}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Terminal;