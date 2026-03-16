export interface TrainingModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  status: 'locked' | 'available' | 'completed';
}

export interface PhishingEmail {
  id: string;
  sender: string;
  subject: string;
  content: string;
  isPhishing: boolean;
  redFlags: string[];
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UserProgress {
  completedModules: string[];
  quizScores: Record<string, number>;
  lastActive: string;
}
