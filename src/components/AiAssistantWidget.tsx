import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, RefreshCw, MessageSquare } from 'lucide-react';
import { ChatMessage } from '../types';

interface AiAssistantWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
}

export const AiAssistantWidget: React.FC<AiAssistantWidgetProps> = ({ isOpen, onClose, onToggle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! I am Preethi's AI Portfolio Assistant powered by Gemini. Ask me anything about Preethi's technical skills, Infosys internship experience, Java/Spring Boot projects, or placement readiness!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    "What is Saptha's experience with Java & Spring Boot?",
    "Tell me about Saptha's Infosys Internship.",
    "What AI projects has Saptha built?",
    "Why hire Saptha for a Software Engineering role?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const sendMessage = async (questionText?: string) => {
    const textToSend = questionText || input.trim();
    if (!textToSend || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!questionText) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend }),
      });
      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || "Thank you for asking! Saptha is a Java Full Stack Developer skilled in Spring Boot, React, and MySQL.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: data.mode,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: "Saptha Preethi S is a final-year Information Technology undergraduate specializing in Java Full-Stack applications (Spring Boot, React, MySQL) and AI integration. She completed an internship at Infosys building SmartShelfX Inventory System.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: 'smart_fallback',
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Launcher Button (bottom right) */}
      {!isOpen && (
        <button
          onClick={onToggle}
          id="floating-ai-widget-toggle"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-2xl shadow-purple-500/40 border border-white/20 hover:scale-105 transition-all group"
        >
          <Sparkles className="w-4 h-4 text-purple-200 animate-pulse group-hover:rotate-12 transition-transform" />
          <span>Ask Preethi's AI</span>
        </button>
      )}

      {/* Floating Chat Drawer / Popover */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[92vw] sm:w-[420px] h-[550px] glass-panel rounded-3xl border border-white/20 shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          
          {/* Header */}
          <div className="p-4 border-b border-gray-800 bg-gray-900/90 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-purple-950 border border-purple-500/40 text-purple-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>Preethi's AI Assistant</span>
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                </h4>
                <p className="text-[10px] text-gray-400 font-mono">
                  Powered by Gemini 3.6 Flash
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Question Chips */}
          <div className="px-4 py-2 bg-purple-950/30 border-b border-purple-500/20 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => sendMessage(q)}
                className="px-2.5 py-1 rounded-full bg-gray-900/90 border border-purple-500/30 text-purple-200 text-[10px] font-medium whitespace-nowrap hover:bg-purple-900/50 transition-colors shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#070a14]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-2 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`p-1.5 rounded-lg text-white shrink-0 ${
                    msg.sender === 'user' ? 'bg-cyan-600' : 'bg-purple-900/80 border border-purple-500/40'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5 text-purple-300" />}
                </div>

                <div
                  className={`max-w-[82%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-cyan-950 text-cyan-100 border border-cyan-500/30'
                      : 'bg-gray-900 text-gray-200 border border-gray-800'
                  }`}
                >
                  <div className="whitespace-pre-line">{msg.text}</div>
                  <div className="mt-1 text-[9px] text-gray-500 text-right font-mono">
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-purple-400 font-mono p-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>AI assistant is formulating response...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 border-t border-gray-800 bg-gray-900/90 flex gap-2"
          >
            <input
              type="text"
              placeholder="Ask about Preethi's background..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3.5 py-2 rounded-xl bg-gray-950 border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center justify-center shadow-md shadow-purple-500/20"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}
    </>
  );
};
