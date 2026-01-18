
export type QuestionType = 
  | 'text' 
  | 'textarea' 
  | 'email' 
  | 'phone' 
  | 'url' 
  | 'number' 
  | 'date' 
  | 'dropdown' 
  | 'checkboxes' 
  | 'rating' 
  | 'opinion' 
  | 'yesno' 
  | 'file';

export type FormCategory = 'feedback' | 'survey' | 'leadgen' | 'job' | 'quiz';

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  description: string;
  placeholder: string;
  required: boolean;
  options: string[];
  evaluationCriteria?: string;
}

export interface FormTheme {
  name: string;
  primary: string;
  accent: string;
  text: string;
  highlight: string;
  gradient: string;
  cardBg: string;
  previewUrl: string;
}

export interface Form {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  theme: string;
  category: FormCategory;
  thankYouMessage: string;
  createdAt: string;
  lastUpdated: string;
}

export interface EvaluationResult {
  questionId: string;
  isCorrect: boolean;
  explanation: string;
  correctAnswer?: string;
}

export interface Response {
  id: string;
  formId: string;
  formTitle: string;
  answers: Record<string, any>;
  submittedAt: string;
  aiScore?: number;
  aiFeedback?: string;
  evaluationResults?: EvaluationResult[];
}

export type View = 'landing' | 'auth' | 'dashboard' | 'editor' | 'player' | 'responses';
