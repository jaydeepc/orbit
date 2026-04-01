"use client";

import { useState } from "react";
import { MockActionItems } from "@/lib/mockData";
import { CheckCircle2, Circle, Clock, AlertTriangle, ArrowRight, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function ActionItems() {
  const [items, setItems] = useState(MockActionItems);
  const [toastMessage, setToastMessage] = useState("");

  const toggleStatus = (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'Completed' ? 'Pending' : 'Completed';
    setItems(items.map(i => i.id === id ? { ...i, status: newStatus } : i));
    
    if (newStatus === 'Completed') {
      setToastMessage("Action item marked as successfully completed.");
      setTimeout(() => setToastMessage(""), 3000);
    }
  };

  const containerVars = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVars: any = { hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } };

  return (
    <div className="flex-1 w-full bg-[#FCFCFD] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200/60 pt-12 pb-8 px-6 md:px-10 lg:px-12 shadow-[0_4px_30px_rgba(0,0,0,0.02)] relative z-10">
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-gradient-message opacity-10 rounded-full blur-[80px] -translate-y-1/2 pointer-events-none"></div>
        <div className="max-w-[1000px] mx-auto flex flex-col sm:flex-row justify-between sm:items-end gap-6 relative z-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#2B4054] mb-2 tracking-tight">Action Items Tracker</h1>
            <p className="text-gray-500 text-lg">Manage and track follow-ups assigned directly from board meetings.</p>
          </div>
          <button className="bg-[#F26841] hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-[0_4px_20px_rgba(242,104,65,0.3)] flex items-center justify-center gap-2">
             <Plus className="w-4 h-4" /> New Item
          </button>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-6 md:px-10 lg:px-12 py-10 relative z-0">
         
         {/* Simple Toast Notifier */}
         <AnimatePresence>
            {toastMessage && (
               <motion.div 
                 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                 className="mb-6 bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-3 rounded-xl flex items-center gap-3 font-semibold text-sm shadow-sm"
               >
                 <CheckCircle2 className="w-5 h-5" /> {toastMessage}
               </motion.div>
            )}
         </AnimatePresence>

         <motion.div variants={containerVars} initial="hidden" animate="show" className="space-y-4">
           {items.map((action) => {
             const isOverdue = action.status === 'Overdue';
             const isCompleted = action.status === 'Completed';

             return (
               <motion.div variants={itemVars} key={action.id} className={`bg-white rounded-2xl p-6 border transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] group ${isCompleted ? 'border-gray-100 bg-gray-50/50' : 'border-gray-200 shadow-sm'}`}>
                  <div className="flex items-start md:items-center gap-4">
                    <button 
                       onClick={() => toggleStatus(action.id, action.status)}
                       className={`shrink-0 mt-1 md:mt-0 transition-transform active:scale-90 ${isCompleted ? 'text-[#0AAE5F]' : 'text-gray-300 hover:text-[#F26841]'}`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-8 h-8" /> : <Circle className="w-8 h-8" />}
                    </button>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                         <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${action.priority === 'High' ? 'bg-red-50 text-red-600 border border-red-100' : action.priority === 'Medium' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}>
                           {action.priority} Priority
                         </span>
                         {!isCompleted && isOverdue && (
                           <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-red-100 text-red-700">
                             <AlertTriangle className="w-3 h-3" /> Overdue
                           </span>
                         )}
                      </div>
                      
                      <h3 className={`font-bold text-lg md:text-xl transition-all ${isCompleted ? 'text-gray-400 line-through decoration-gray-300' : 'text-gray-900 group-hover:text-[#2B4054]'}`}>
                        {action.task}
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3 text-sm font-medium text-gray-500">
                        <div className="flex items-center gap-1.5">
                           <Clock className="w-4 h-4 text-gray-400" /> 
                           Due: {new Date(action.deadline).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                        <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-gray-200"></div>
                        <div className="flex items-center gap-1.5">
                           From: <span className="text-gray-700 font-bold">{action.meetingRef}</span>
                        </div>
                      </div>
                    </div>
                    
                    {!isCompleted && (
                      <Link 
                         href={action.meetingId && action.fileId ? `/meeting/${action.meetingId}/review/${action.fileId}?actionId=${action.id}` : "/documents"} 
                         className="hidden md:flex shrink-0 items-center justify-center px-4 py-2 rounded-xl bg-gray-50 border border-gray-100 text-gray-600 font-semibold hover:bg-[#2B4054] hover:text-white transition-all ml-4 text-sm gap-2"
                      >
                         Review Materials <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
               </motion.div>
             )
           })}
         </motion.div>
      </div>
    </div>
  );
}
