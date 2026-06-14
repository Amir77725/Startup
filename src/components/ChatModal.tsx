import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  ownerName: string;
}
export function ChatModal({ isOpen, onClose, ownerName }: ChatModalProps) {
  const { t } = useLanguage();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
  {
    id: 1,
    text: `Hello! I'm ${ownerName}. How can I help you with this investment opportunity?`,
    sender: 'owner'
  }]
  );
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setMessages([
    ...messages,
    {
      id: Date.now(),
      text: message,
      sender: 'user'
    }]
    );
    setMessage('');
  };
  return (
    <AnimatePresence>
      {isOpen &&
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-tez-slate/50 backdrop-blur-sm">
          <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 20
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
            y: 20
          }}
          className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col h-[500px]">
          
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-tez-gray/20 bg-white">
              <h3 className="text-lg font-semibold text-tez-slate">
                {t('chat.title')}
              </h3>
              <button
              onClick={onClose}
              className="p-2 text-tez-gray hover:text-tez-slate hover:bg-tez-light rounded-full transition-colors">
              
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-tez-light">
              {messages.map((msg) =>
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              
                  <div
                className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${msg.sender === 'user' ? 'bg-tez-emerald text-white rounded-br-sm' : 'bg-white text-tez-slate border border-tez-gray/10 rounded-bl-sm shadow-sm'}`}>
                
                    {msg.text}
                  </div>
                </div>
            )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-tez-gray/20">
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('chat.placeholder')}
                className="flex-1 px-4 py-2 border border-tez-gray/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-tez-emerald/50 focus:border-tez-emerald text-sm text-tez-slate" />
              
                <button
                type="submit"
                disabled={!message.trim()}
                className="p-2 bg-tez-emerald text-white rounded-xl hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center">
                
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}