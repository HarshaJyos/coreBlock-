import React, { useState } from 'react';
import Layout from './components/Layout';
import HomeDashboard from './views/HomeDashboard';
import LearningDashboard from './views/LearningDashboard';
import RepoDashboard from './views/RepoDashboard';
import ProjectWorkspace from './views/ProjectWorkspace';
import CollabArena from './views/CollabArena';
import Certificate from './components/Certificate';
import { AppView, ProjectCourse } from './types';
import { MessageCircle, Lock } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [activeProject, setActiveProject] = useState<ProjectCourse | null>(null);
  
  // State to manage final project submission
  const [finalProjectSubmitted, setFinalProjectSubmitted] = useState(false);

  const handleSelectProject = (project: ProjectCourse) => {
    setActiveProject(project);
    setCurrentView(AppView.PROJECT_WORKSPACE);
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.PROJECT_WORKSPACE:
        if (!activeProject) return <LearningDashboard onSelectProject={handleSelectProject} />;
        return (
          <div className="h-full absolute inset-0 bg-dark-900 z-10">
            <ProjectWorkspace project={activeProject} onBack={() => setCurrentView(AppView.LEARN_CATALOG)} />
          </div>
        );
      
      case AppView.DASHBOARD:
        return <HomeDashboard onChangeView={setCurrentView} />;

      case AppView.LEARN_CATALOG:
        return <LearningDashboard onSelectProject={handleSelectProject} />;
      
      case AppView.COLLAB_ARENA:
        return <CollabArena />;
      
      case AppView.UNIVERSITY_REPO:
        return (
          <RepoDashboard 
            onUnlockCertificate={() => setFinalProjectSubmitted(true)} 
            isCertificateUnlocked={finalProjectSubmitted}
          />
        );
      
      case AppView.CERTIFICATION:
        if (!finalProjectSubmitted) {
          return (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="bg-dark-800 p-8 rounded-full mb-6">
                <Lock size={64} className="text-slate-500" />
              </div>
              <h2 className="text-3xl font-bold text-slate-300 mb-2">Certificate Locked</h2>
              <p className="text-slate-500 max-w-md mb-8">
                You must complete your final project and submit it via the University Repository page to unlock your graduation certificate.
              </p>
              <button 
                onClick={() => setCurrentView(AppView.UNIVERSITY_REPO)}
                className="text-brand-400 font-bold hover:underline"
              >
                Go to Repository Submission
              </button>
            </div>
          );
        }
        return (
          <div className="p-8 flex items-center justify-center min-h-full bg-dark-900">
             <Certificate 
                studentName="Alex Johnson" 
                projectName="Distributed Key-Value Store" 
                date={new Date().toLocaleDateString()}
             />
          </div>
        );

      case AppView.FORUM:
        return (
          <div className="p-8 flex flex-col items-center justify-center h-full text-slate-500">
             <MessageCircle size={64} className="mb-4 text-dark-700" />
             <h2 className="text-2xl font-bold text-slate-300">University Forums</h2>
             <p>Discuss project modules and semester doubts here.</p>
          </div>
        );

      default:
        return <div>Not Found</div>;
    }
  };

  return (
    <Layout currentView={currentView} onChangeView={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;