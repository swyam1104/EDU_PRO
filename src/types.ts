export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  university: string;
  branch: string;
  year: string;
  registrationId: string;
  isPremium: boolean;
  createdAt?: any;
  updatedAt?: any;
}

export interface CourseMaterial {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'code';
  content: string;
}

export interface CourseTestQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: 'Core' | 'Development' | 'AI/ML' | 'Soft Skills';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  progress: number;
  modules: number;
  image: string;
  materials?: CourseMaterial[];
  finalTest?: CourseTestQuestion[];
}

export interface Assessment {
  id: string;
  type: 'Aptitude' | 'Verbal' | 'Problem Solving' | 'Critical Thinking' | 'Mock Interview';
  score: number;
  total: number;
  date: string;
  feedback?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuedDate: string;
  issuer: string;
  signature: string;
}
