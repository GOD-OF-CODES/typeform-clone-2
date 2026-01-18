
import React from 'react';
import { 
  Type, 
  AlignLeft, 
  Mail, 
  Phone, 
  Link2, 
  Hash, 
  Calendar, 
  ChevronDown, 
  CheckSquare, 
  Star, 
  BarChart, 
  ToggleLeft, 
  Upload,
  MessageSquare,
  ClipboardList,
  UserPlus,
  Briefcase,
  BrainCircuit
} from 'lucide-react';
import { FormTheme, QuestionType, FormCategory } from './types';

export const THEMES: Record<string, FormTheme> = {
  midnight: { 
    name: 'Midnight', 
    primary: '#0f172a', 
    accent: '#3b82f6', 
    text: '#f8fafc', 
    highlight: '#60a5fa', 
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    cardBg: 'rgba(30, 41, 59, 0.7)',
    previewUrl: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=400&q=80'
  },
  ocean: { 
    name: 'Ocean', 
    primary: '#0369a1', 
    accent: '#0ea5e9', 
    text: '#f0f9ff', 
    highlight: '#bae6fd', 
    gradient: 'linear-gradient(135deg, #0369a1 0%, #075985 100%)',
    cardBg: 'rgba(7, 89, 133, 0.7)',
    previewUrl: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=400&q=80'
  },
  sunset: { 
    name: 'Sunset', 
    primary: '#be123c', 
    accent: '#fb7185', 
    text: '#fff1f2', 
    highlight: '#fecdd3', 
    gradient: 'linear-gradient(135deg, #be123c 0%, #e11d48 100%)',
    cardBg: 'rgba(225, 29, 72, 0.7)',
    previewUrl: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=400&q=80'
  },
  forest: { 
    name: 'Forest', 
    primary: '#166534', 
    accent: '#22c55e', 
    text: '#f0fdf4', 
    highlight: '#bbf7d0', 
    gradient: 'linear-gradient(135deg, #166534 0%, #14532d 100%)',
    cardBg: 'rgba(20, 83, 45, 0.7)',
    previewUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=400&q=80'
  },
  lavender: { 
    name: 'Lavender', 
    primary: '#6d28d9', 
    accent: '#a78bfa', 
    text: '#f5f3ff', 
    highlight: '#ddd6fe', 
    gradient: 'linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%)',
    cardBg: 'rgba(76, 29, 149, 0.7)',
    previewUrl: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=400&q=80'
  },
  glass: { 
    name: 'Frosted', 
    primary: '#ffffff', 
    accent: '#3b82f6', 
    text: '#1e293b', 
    highlight: '#2563eb', 
    gradient: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
    cardBg: 'rgba(255, 255, 255, 0.8)',
    previewUrl: 'https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&w=400&q=80'
  }
};

export const QUESTION_TYPES: { value: QuestionType; label: string; icon: React.ReactNode; description: string }[] = [
  { value: 'text', label: 'Short Text', icon: <Type className="w-5 h-5"/>, description: 'Single line of text' },
  { value: 'textarea', label: 'Long Text', icon: <AlignLeft className="w-5 h-5"/>, description: 'Multiple lines for longer responses' },
  { value: 'email', label: 'Email', icon: <Mail className="w-5 h-5"/>, description: 'Validated email address' },
  { value: 'phone', label: 'Phone', icon: <Phone className="w-5 h-5"/>, description: 'Numeric phone format' },
  { value: 'url', label: 'URL', icon: <Link2 className="w-5 h-5"/>, description: 'Website link' },
  { value: 'number', label: 'Number', icon: <Hash className="w-5 h-5"/>, description: 'Numeric values only' },
  { value: 'date', label: 'Date', icon: <Calendar className="w-5 h-5"/>, description: 'Day, month, and year' },
  { value: 'dropdown', label: 'Dropdown', icon: <ChevronDown className="w-5 h-5"/>, description: 'Select one from many' },
  { value: 'checkboxes', label: 'Multiple Choice', icon: <CheckSquare className="w-5 h-5"/>, description: 'Pick one or more options' },
  { value: 'rating', label: 'Rating', icon: <Star className="w-5 h-5"/>, description: 'Star or heart rating' },
  { value: 'opinion', label: 'Opinion Scale', icon: <BarChart className="w-5 h-5"/>, description: 'Scale from 1 to 10' },
  { value: 'yesno', label: 'Yes/No', icon: <ToggleLeft className="w-5 h-5"/>, description: 'Binary choice' },
  { value: 'file', label: 'File Upload', icon: <Upload className="w-5 h-5"/>, description: 'Accept documents or images' }
];

export const FORM_CATEGORIES: { value: FormCategory; label: string; icon: React.ReactNode; color: string; bg: string; description: string }[] = [
  { 
    value: 'feedback', 
    label: 'Feedback', 
    icon: <MessageSquare className="w-6 h-6" />, 
    color: 'text-blue-600', 
    bg: 'bg-blue-50',
    description: 'Gather insights from customers or students.'
  },
  { 
    value: 'survey', 
    label: 'Survey', 
    icon: <ClipboardList className="w-6 h-6" />, 
    color: 'text-indigo-600', 
    bg: 'bg-indigo-50',
    description: 'Detailed research and population data.'
  },
  { 
    value: 'leadgen', 
    label: 'Lead Gen', 
    icon: <UserPlus className="w-6 h-6" />, 
    color: 'text-emerald-600', 
    bg: 'bg-emerald-50',
    description: 'Capture emails and sign-up inquiries.'
  },
  { 
    value: 'job', 
    label: 'Job App', 
    icon: <Briefcase className="w-6 h-6" />, 
    color: 'text-amber-600', 
    bg: 'bg-amber-50',
    description: 'Manage talent intake and applications.'
  },
  { 
    value: 'quiz', 
    label: 'Quiz', 
    icon: <BrainCircuit className="w-6 h-6" />, 
    color: 'text-rose-600', 
    bg: 'bg-rose-50',
    description: 'Assess knowledge and score respondents.'
  },
];
