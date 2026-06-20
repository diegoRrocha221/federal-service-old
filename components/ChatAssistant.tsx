import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, User, Bot, Loader2 } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

export const ChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'Olá! Bem-vindo à Federal Service. Como posso ajudar com sua segurança ou serviços terceirizados hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      const responseText = await sendMessageToGemini(userMessage.text, history);

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: 'Desculpe, tive um problema de conexão. Por favor, entre em contato via telefone.',
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-40 p-4 rounded-full shadow-2xl transition-all duration-300 border border-gold-500/20 ${isOpen ? 'bg-neutral-800 rotate-90 text-neutral-400' : 'bg-gold-500 hover:bg-gold-400 text-neutral-900'}`}
        aria-label="Consultor Virtual"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-7 w-7" />}
      </button>

      {/* Chat Window */}
      <div 
        className={`fixed bottom-24 right-6 w-80 sm:w-96 bg-neutral-900 rounded-lg shadow-2xl z-40 flex flex-col transition-all duration-300 origin-bottom-right border border-neutral-800 overflow-hidden ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}
        style={{ height: '500px', maxHeight: '80vh' }}
      >
        {/* Header */}
        <div className="bg-neutral-950 p-4 flex items-center border-b border-neutral-800">
          <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center mr-3">
             <Bot className="h-6 w-6 text-neutral-950" />
          </div>
          <div>
            <h3 className="font-bold text-white font-serif">Consultor Federal</h3>
            <p className="text-xs text-gold-500">Online | Soluções Corporativas</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto bg-neutral-900 scrollbar-hide">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex mb-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-md text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-gold-500 text-neutral-950 rounded-br-none font-medium' 
                  : 'bg-neutral-800 text-neutral-200 border border-neutral-700 rounded-bl-none'
              }`}>
                 {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start mb-4">
               <div className="bg-neutral-800 p-3 rounded-md shadow-sm border border-neutral-700 rounded-bl-none flex items-center">
                 <Loader2 className="h-4 w-4 text-gold-500 animate-spin mr-2" />
                 <span className="text-xs text-neutral-400">Digitando...</span>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-neutral-950 border-t border-neutral-800">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Digite sua dúvida..."
              className="flex-1 px-4 py-2 bg-neutral-900 border border-neutral-800 text-white rounded-full text-sm focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 placeholder-neutral-600"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="p-2 bg-gold-500 text-neutral-900 rounded-full hover:bg-gold-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};