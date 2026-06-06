import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';
import api from '../../utils/api';

export default function InterviewChat({ sessionData, onComplete }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (sessionData && sessionData.questions && sessionData.questions.length > 0) {
      const q = sessionData.questions[0];
      setMessages([
        {
          id: 'welcome',
          role: 'ai',
          content: "Welcome to your mock interview! I'll be your AI interviewer today. Let's begin with the first question.",
          timestamp: new Date(),
        },
        {
          id: `q_0`,
          role: 'ai',
          content: q.question,
          meta: { difficulty: q.difficulty || 'medium', category: q.category || 'general' },
          timestamp: new Date(),
        }
      ]);
    }
  }, [sessionData]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: input,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    const answerToSend = input;
    setInput('');
    setIsTyping(true);

    try {
      const res = await api.post(`/interview/sessions/${sessionData._id}/answer`, {
        questionIndex: currentQuestionIdx,
        answer: answerToSend
      });

      const { evaluation, sessionStatus } = res.data.data;

      const feedbackMsg = {
        id: `feedback_${Date.now()}`,
        role: 'ai',
        content: `Feedback: ${evaluation.feedback} (Score: ${evaluation.score}/100)`,
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, feedbackMsg]);

      if (sessionStatus === 'completed') {
        setTimeout(() => {
          onComplete();
        }, 2000);
      } else {
        const nextIdx = currentQuestionIdx + 1;
        if (nextIdx < sessionData.questions.length) {
          const q = sessionData.questions[nextIdx];
          setTimeout(() => {
            setMessages((prev) => [
              ...prev,
              {
                id: `q_${nextIdx}`,
                role: 'ai',
                content: q.question,
                meta: { difficulty: q.difficulty || 'medium', category: q.category || 'general' },
                timestamp: new Date(),
              },
            ]);
            setCurrentQuestionIdx(nextIdx);
            setIsTyping(false);
          }, 1000);
        } else {
          setIsTyping(false);
        }
      }
    } catch (err) {
      console.error('Failed to submit answer:', err);
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!sessionData) return null;

  return (
    <div className="flex flex-col h-full">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-1' : 'order-1'}`}>
                {msg.meta && (
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      msg.meta.difficulty === 'hard' ? 'bg-red-500/20 text-red-400' :
                      msg.meta.difficulty === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {msg.meta.difficulty}
                    </span>
                    <span className="text-[10px] text-secondary-500">{msg.meta.category}</span>
                  </div>
                )}
                <div
                  className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary text-white rounded-br-md'
                      : 'bg-white/5 border border-white/10 text-secondary-200 rounded-bl-md'
                  }`}
                >
                  {msg.content}
                </div>
                <span className="text-[10px] text-secondary-600 mt-1 block px-1">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-secondary-500"
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    className="w-2 h-2 rounded-full bg-secondary-500"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-white/5 bg-white/[0.02]">
        <div className="flex items-end gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your answer..."
            rows={1}
            disabled={isTyping}
            className="flex-1 resize-none min-h-[44px] max-h-32 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-50"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="p-3 rounded-xl bg-primary text-white disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
          >
            <PaperAirplaneIcon className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
