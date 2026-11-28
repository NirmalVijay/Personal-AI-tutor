
import React, { useState, useRef, useEffect } from 'react';
import { askTutor } from '../services/geminiService';
import { SendIcon, LogoIcon } from './icons';

interface Message {
  text: string;
  role: 'user' | 'model';
}

const AskTutor: React.FC = () => {
  const [history, setHistory] = useState<Message[]>([
      { role: 'model', text: "Hello! I'm your AI Tutor. Ask me anything about your studies, and I'll do my best to help you understand." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { text: input, role: 'user' };
    setHistory(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const responseText = await askTutor(input, history.map(h => ({text: h.text, role: h.role === 'model' ? 'model' : 'user'})));
      const modelMessage: Message = { text: responseText, role: 'model' };
      setHistory(prev => [...prev, modelMessage]);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-md">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-bold text-center">Ask Your AI Tutor</h2>
        </div>
      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        {history.map((msg, index) => (
          <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'model' && <div className="w-8 h-8 flex-shrink-0 bg-indigo-500 rounded-full flex items-center justify-center"><LogoIcon className="w-5 h-5 text-white" /></div>}
            <div className={`max-w-md p-3 rounded-xl ${msg.role === 'user' ? 'bg-indigo-500 text-white rounded-br-none' : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-none'}`}>
              <p className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }} />
            </div>
          </div>
        ))}
        {loading && (
            <div className="flex items-start gap-3">
                <div className="w-8 h-8 flex-shrink-0 bg-indigo-500 rounded-full flex items-center justify-center"><LogoIcon className="w-5 h-5 text-white" /></div>
                <div className="max-w-md p-3 rounded-xl bg-slate-200 dark:bg-slate-700">
                    <div className="flex items-center space-x-1">
                        <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce"></span>
                    </div>
                </div>
            </div>
        )}
        {error && <p className="text-red-500 text-center">{error}</p>}
        <div ref={chatEndRef} />
      </div>
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your question here..."
            className="flex-1 px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
            disabled={loading}
          />
          <button onClick={handleSendMessage} disabled={loading || !input.trim()} className="p-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors">
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AskTutor;
