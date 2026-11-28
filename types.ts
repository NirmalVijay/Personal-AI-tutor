
export type View = 'dashboard' | 'plan' | 'quiz' | 'ask';

export interface Student {
  id: number;
  name: string;
  email: string;
  grade: number;
}

export interface Topic {
  topic_id: string;
  topic_name: string;
  description: string;
}

export interface StudentPerformance {
  id: number;
  student_id: number;
  topic_id: string;
  date: string; // YYYY-MM-DD
  score: number; // 0 to 100
  attempts: number;
  time_spent_minutes: number;
}

export interface Question {
  question: string;
  choices: string[];
  answer_index: number;
  explanation: string;
}

export interface Quiz {
  quiz_id: string;
  student_id: number;
  topic_id: string;
  questions: Question[];
  created_at: string;
  difficulty: number;
}
