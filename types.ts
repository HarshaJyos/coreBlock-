export enum AppView {
  DASHBOARD = 'DASHBOARD',
  LEARN_CATALOG = 'LEARN_CATALOG',
  PROJECT_WORKSPACE = 'PROJECT_WORKSPACE',
  UNIVERSITY_REPO = 'UNIVERSITY_REPO',
  CERTIFICATION = 'CERTIFICATION',
  FORUM = 'FORUM',
  COLLAB_ARENA = 'COLLAB_ARENA'
}

export interface ProjectCourse {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  totalSteps: number;
  icon: string; // Lucid icon name
}

export interface RepoSubmission {
  id: string;
  studentName: string;
  projectName: string;
  department: string;
  year: string;
  semester: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  repoUrl: string;
  submittedAt: string;
  files?: FileNode[];
}

export interface FileNode {
  name: string;
  type: 'file' | 'folder';
  content?: string;
  children?: FileNode[];
}

export interface ForumPost {
  id: string;
  author: string;
  role: 'Student' | 'Tutor' | 'AI';
  content: string;
  timestamp: string;
}

export interface CommitLog {
  id: string;
  message: string;
  hash: string;
  timestamp: string;
  status: 'Success' | 'Failed';
}

export interface CollabProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  tags: string[];
  activeUsers: number;
}

export interface CollabSession {
  id: string;
  problem: CollabProblem;
  startTime: string;
  status: 'Active' | 'Completed';
  participants: CollabParticipant[];
}

export interface CollabParticipant {
  name: string;
  avatar: string;
  status: 'Coding' | 'Debugging' | 'Completed' | 'Idle';
  timeSpent: string;
  complexity: 'O(n)' | 'O(n^2)' | 'O(log n)' | '-';
  linesOfCode: number;
  notes?: string;
  isCurrentUser?: boolean;
}

export type TechStack = 'Node.js' | 'Go' | 'Rust' | 'Python' | 'C++';

export interface Notification {
  id: string;
  type: 'invite' | 'info' | 'success';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Friend {
  id: string;
  name: string;
  status: 'Online' | 'Offline' | 'In Session';
  avatar: string;
}
