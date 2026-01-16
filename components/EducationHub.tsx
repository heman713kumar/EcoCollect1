import React, { useState, useRef, useEffect } from 'react';
import { getSortingAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Bot, User as UserIcon, Loader2, Sparkles, BookOpen } from 'lucide-react';

const EducationHub: React.FC = () => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hi! I'm EcoBot. 🌿 I can help you decide how to recycle specific items or answer questions about waste management. Try asking 'How do I recycle a pizza box?'",
      timestamp: new Date()
    }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: query,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setQuery('');
    setLoading(true);

    const responseText = await getSortingAdvice(userMsg.text);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
      {/* Static Content / Guide */}
      <div className="lg:col-span-1 overflow-y-auto pr-2 space-y-6">
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6" />
            <h3 className="text-xl font-bold">Quick Guide</h3>
          </div>
          <p className="text-emerald-50 text-sm mb-4">
            Effective recycling starts with proper sorting. Here are the golden rules:
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">1</span>
              <span>Clean your recyclables. Food residue contaminates the batch.</span>
            </li>
            <li className="flex gap-2">
              <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">2</span>
              <span>Flatten cardboard boxes to save space.</span>
            </li>
            <li className="flex gap-2">
              <span className="bg-white/20 rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">3</span>
              <span>Separate caps from bottles if they are different materials.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-emerald-50 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Did You Know?</h3>
          <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 mb-4">
            <p className="text-sm text-yellow-800 italic">
              "Recycling one aluminum can saves enough energy to run a TV for 3 hours."
            </p>
          </div>
           <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <p className="text-sm text-blue-800 italic">
              "Glass is 100% recyclable and can be recycled endlessly without loss in quality or purity."
            </p>
          </div>
        </div>
      </div>

      {/* AI Chat Interface */}
      <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-emerald-50 flex flex-col h-full overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-emerald-50/50">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                    <Sparkles className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                    <h3 className="font-bold text-gray-800">EcoBot Assistant</h3>
                    <p className="text-xs text-gray-500">Powered by Gemini AI</p>
                </div>
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">Online</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.role === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-gray-200' : 'bg-emerald-100'
                }`}
              >
                {msg.role === 'user' ? (
                  <UserIcon className="w-5 h-5 text-gray-600" />
                ) : (
                  <Bot className="w-5 h-5 text-emerald-600" />
                )}
              </div>
              <div
                className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user'
                    ? 'bg-emerald-600 text-white rounded-tr-none'
                    : 'bg-gray-100 text-gray-800 rounded-tl-none'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <p className={`text-[10px] mt-1 opacity-70 ${msg.role === 'user' ? 'text-emerald-100' : 'text-gray-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="bg-gray-100 p-3 rounded-2xl rounded-tl-none">
                <Loader2 className="w-5 h-5 text-gray-500 animate-spin" />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-100 bg-white">
          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about recycling..."
              className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white p-2.5 rounded-xl transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EducationHub;