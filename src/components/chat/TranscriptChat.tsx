"use client";

import { useState, useRef, useEffect } from "react";
import { X, Sparkles, Send, Bot, User, Loader2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TranscriptChatProps {
  isOpen: boolean;
  onClose: () => void;
  meetingTitle: string;
}

export default function TranscriptChat({ isOpen, onClose, meetingTitle }: TranscriptChatProps) {
  const [messages, setMessages] = useState([
    { role: 'system', content: `Hello! I have fully processed the audio and video transcripts for "${meetingTitle}". I can summarize key points, identify action items assigned to you, or clarify specific discussions. What would you like to know?` }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const suggestedQueries = [
    "Summarize the Q3 Financial Review",
    "Did anyone assign me an action item?",
    "What was the resolution on the AI Budget?"
  ];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    // Add user message
    const newMessages = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = "Based on the transcript, the board unanimously agreed to proceed with the proposed timeline. The CFO noted that budget allocations have already been mapped for Q4.";
      if (text.toLowerCase().includes('action item')) {
         aiResponse = "Yes. Anand Piramal was assigned one action item during the closing remarks: 'Review the IndiaRF integration roadmap and provide feedback by Friday.'";
      } else if (text.toLowerCase().includes('budget')) {
         aiResponse = "The AI Operations Budget was approved at $2.4M for the fiscal year, with the caveat that quarterly ROI reports must be presented starting Q1.";
      }
      
      setMessages([...newMessages, { role: 'system', content: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />
          
          {/* Drawer */}
          <motion.div 
            initial={{ x: '100%', opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: '100%', opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-[480px] bg-white shadow-[-20px_0_40px_rgba(0,0,0,0.1)] z-50 flex flex-col border-l border-gray-100"
          >
             {/* Header */}
             <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/50">
               <div>
                 <div className="flex items-center gap-2 mb-1">
                   <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center text-white">
                     <Sparkles className="w-4 h-4" />
                   </div>
                   <h2 className="font-extrabold text-gray-900 text-lg">AI Transcript Assistant</h2>
                 </div>
                 <p className="text-sm text-gray-500 font-medium ml-10">Chatting over: <span className="text-gray-900 truncate">{meetingTitle}</span></p>
               </div>
               <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 text-gray-500 transition-colors">
                 <X className="w-5 h-5" />
               </button>
             </div>

             {/* Chat Log */}
             <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
                {messages.map((msg, idx) => (
                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex flex-shrink-0 items-center justify-center mt-1 shadow-sm ${msg.role === 'user' ? 'bg-piramal-main-blue text-white' : 'bg-orange-50 border border-orange-100 text-piramal-main-orange'}`}>
                        {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-5 h-5" />}
                      </div>
                      <div className={`p-4 rounded-2xl max-w-[80%] text-[15px] leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-piramal-main-blue text-white rounded-tr-none' : 'bg-gray-50 border border-gray-100 text-gray-800 rounded-tl-none font-medium'}`}>
                        {msg.content}
                      </div>
                   </motion.div>
                ))}
                
                {isTyping && (
                   <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-orange-50 border border-orange-100 text-piramal-main-orange flex flex-shrink-0 items-center justify-center mt-1 shadow-sm">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div className="bg-gray-50 border border-gray-100 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                         <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                         <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                   </motion.div>
                )}
                <div ref={endRef} />
             </div>

             {/* Suggested Queries */}
             {messages.length === 1 && (
               <div className="px-6 pb-2 space-y-2">
                 {suggestedQueries.map((q, i) => (
                   <button key={i} onClick={() => handleSend(q)} className="w-full text-left bg-blue-50/50 hover:bg-blue-50 border border-blue-100/50 px-4 py-2.5 rounded-xl text-sm font-semibold text-piramal-main-blue transition-colors flex items-center justify-between group">
                      {q}
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0" />
                   </button>
                 ))}
               </div>
             )}

             {/* Input Area */}
             <div className="p-6 border-t border-gray-100 bg-white">
                <form onSubmit={(e) => { e.preventDefault(); handleSend(input); }} className="relative">
                   <input 
                     type="text" 
                     value={input}
                     onChange={(e) => setInput(e.target.value)}
                     placeholder="Ask the AI about this meeting..."
                     className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-5 pr-14 py-4 focus:bg-white focus:ring-2 focus:ring-piramal-main-blue outline-none transition-all shadow-inner text-[15px]"
                   />
                   <button type="submit" disabled={!input.trim() || isTyping} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-piramal-main-blue text-white rounded-xl flex items-center justify-center hover:bg-blue-900 transition-colors disabled:opacity-50 disabled:bg-gray-400">
                     <Send className="w-4 h-4" />
                   </button>
                </form>
                <div className="text-center mt-3 flex items-center justify-center gap-1.5 opacity-60">
                  <Sparkles className="w-3 h-3 text-orange-500" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">AI Verified Summary Engine</span>
                </div>
             </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
