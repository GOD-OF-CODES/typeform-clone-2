
import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Editor from './components/Editor';
import FormPlayer from './components/FormPlayer';
import Responses from './components/Responses';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import { View, Form, Response, FormCategory } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<View>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [forms, setForms] = useState<Form[]>([]);
  const [responses, setResponses] = useState<Response[]>([]);
  const [activeForm, setActiveForm] = useState<Form | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load from local storage
  useEffect(() => {
    const storedForms = JSON.parse(localStorage.getItem('openform_pro_forms') || '[]');
    const storedResponses = JSON.parse(localStorage.getItem('openform_pro_responses') || '[]');
    const auth = localStorage.getItem('openform_pro_auth') === 'true';
    
    setForms(storedForms);
    setResponses(storedResponses);
    setIsAuthenticated(auth);
    
    // If authenticated, skip landing
    if (auth) {
      setView('dashboard');
    }
    
    setIsLoading(false);
  }, []);

  // Save to local storage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('openform_pro_forms', JSON.stringify(forms));
    }
  }, [forms, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('openform_pro_responses', JSON.stringify(responses));
    }
  }, [responses, isLoading]);

  useEffect(() => {
    localStorage.setItem('openform_pro_auth', isAuthenticated.toString());
  }, [isAuthenticated]);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setView('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setView('landing');
  };

  const handleCreateForm = (category: FormCategory = 'feedback') => {
    const titles: Record<FormCategory, string> = {
      feedback: 'Customer Feedback',
      survey: 'Market Research Survey',
      leadgen: 'New Lead Inquiry',
      job: 'Job Application',
      quiz: 'Knowledge Assessment'
    };

    const newForm: Form = {
      id: Math.random().toString(36).substr(2, 9),
      title: titles[category],
      description: 'Help us by providing the information below.',
      questions: [],
      theme: 'glass',
      category: category,
      thankYouMessage: 'Thank you for your submission!',
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };
    setForms(prev => [newForm, ...prev]);
    setActiveForm(newForm);
    setView('editor');
  };

  const handleUpdateForm = (updatedForm: Form) => {
    setForms(prev => prev.map(f => f.id === updatedForm.id ? { ...updatedForm, lastUpdated: new Date().toISOString() } : f));
  };

  const handleDeleteForm = (id: string) => {
    setForms(prev => prev.filter(f => f.id !== id));
    setResponses(prev => prev.filter(r => r.formId !== id));
  };

  const handleSubmitResponse = (response: Response) => {
    setResponses(prev => [response, ...prev]);
  };

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-500 font-medium">Loading Workspace...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {view === 'landing' && (
        <LandingPage onGetStarted={() => setView('auth')} />
      )}
      
      {view === 'auth' && (
        <AuthPage onAuthSuccess={handleLogin} onBack={() => setView('landing')} />
      )}

      {view === 'dashboard' && (
        <Dashboard 
          forms={forms} 
          responses={responses}
          onCreate={handleCreateForm} 
          onEdit={(f) => { setActiveForm(f); setView('editor'); }}
          onPlay={(f) => { setActiveForm(f); setView('player'); }}
          onViewResponses={(f) => { setActiveForm(f); setView('responses'); }}
          onDelete={handleDeleteForm}
          onLogout={handleLogout}
        />
      )}
      
      {view === 'editor' && activeForm && (
        <Editor 
          form={activeForm} 
          onSave={(f) => { handleUpdateForm(f); setView('dashboard'); }}
          onCancel={() => setView('dashboard')}
          onPreview={() => setView('player')}
        />
      )}
      
      {view === 'player' && activeForm && (
        <FormPlayer 
          form={activeForm} 
          onSubmit={handleSubmitResponse}
          onExit={() => setView('dashboard')}
        />
      )}
      
      {view === 'responses' && activeForm && (
        <Responses 
          form={activeForm} 
          responses={responses.filter(r => r.formId === activeForm.id)}
          onBack={() => setView('dashboard')}
        />
      )}
    </div>
  );
};

export default App;
