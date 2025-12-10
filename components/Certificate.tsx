import React from 'react';
import { Award, Download } from 'lucide-react';

interface CertificateProps {
  studentName: string;
  projectName: string;
  date: string;
}

const Certificate: React.FC<CertificateProps> = ({ studentName, projectName, date }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative bg-white text-dark-900 w-full max-w-3xl p-12 rounded-lg border-8 border-double border-brand-900 shadow-2xl text-center">
        {/* Watermark-ish effect */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <Award size={300} />
        </div>
        
        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <Award size={64} className="text-brand-600" />
          </div>
          <h1 className="text-4xl font-serif font-bold text-dark-900 mb-2 uppercase tracking-wider">Certificate of Completion</h1>
          <div className="w-32 h-1 bg-brand-600 mx-auto mb-8"></div>
          
          <p className="text-lg text-slate-600 mb-2">This is to certify that</p>
          <h2 className="text-3xl font-bold text-brand-700 mb-6 font-serif italic">{studentName}</h2>
          
          <p className="text-lg text-slate-600 mb-2">Has successfully designed, built, and submitted the software project:</p>
          <h3 className="text-2xl font-bold text-dark-800 mb-8">{projectName}</h3>
          
          <p className="text-slate-600 max-w-xl mx-auto leading-relaxed">
            Demonstrating proficiency in software engineering, modular design, and version control standards as required by the University Project Guidelines.
          </p>
          
          <div className="flex justify-between items-end mt-16 px-12">
            <div className="text-center">
              <div className="border-t border-slate-400 w-48 pt-2">
                <p className="font-bold text-dark-900">Dr. Alan Turing</p>
                <p className="text-xs text-slate-500 uppercase">Head of Dept.</p>
              </div>
            </div>
            <div className="text-center">
               <p className="text-sm text-slate-400 mb-2">{date}</p>
              <div className="border-t border-slate-400 w-48 pt-2">
                 <p className="font-bold text-dark-900">UniForge System</p>
                 <p className="text-xs text-slate-500 uppercase">Verified Submission</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <button className="mt-8 flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-6 py-3 rounded-lg font-medium shadow-lg transition-all">
        <Download size={20} />
        Download PDF
      </button>
    </div>
  );
};

export default Certificate;