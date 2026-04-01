"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface CalendarProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  highlightedDates?: string[]; // Array of YYYY-MM-DD
  className?: string;
  showAIButton?: boolean;
  onAIFindSlot?: () => void;
  aiLoading?: boolean;
}

export default function Calendar({ selectedDate, onSelectDate, highlightedDates = [], className = "", showAIButton = false, onAIFindSlot, aiLoading = false }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1));
  const [direction, setDirection] = useState(0);

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const startingDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay(); // 0 is Sunday
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const nextMonth = () => {
    setDirection(1);
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setDirection(-1);
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 50 : -50, opacity: 0 }),
    center: { zIndex: 1, x: 0, opacity: 1 },
    exit: (dir: number) => ({ zIndex: 0, x: dir < 0 ? 50 : -50, opacity: 0 })
  };

  // Generate blank spaces for days before the 1st
  const blanks = Array.from({ length: startingDay }).map((_, i) => <div key={`blank-${i}`} className="w-10 h-10"></div>);
  
  // Generate actual calendar days
  const days = Array.from({ length: daysInMonth }).map((_, i) => {
    const dayDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i + 1);
    const dateStr = `${dayDate.getFullYear()}-${String(dayDate.getMonth() + 1).padStart(2, '0')}-${String(dayDate.getDate()).padStart(2, '0')}`;
    
    const isSelected = selectedDate.getDate() === dayDate.getDate() && selectedDate.getMonth() === dayDate.getMonth() && selectedDate.getFullYear() === dayDate.getFullYear();
    const isHighlighted = highlightedDates.includes(dateStr);

    return (
      <button
        key={`day-${i}`}
        onClick={() => onSelectDate(dayDate)}
        className={`relative flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold transition-all ${
          isSelected 
             ? 'bg-piramal-main-orange text-white shadow-md transform scale-105' 
             : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
        }`}
      >
        {i + 1}
        {isHighlighted && !isSelected && (
           <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-piramal-main-blue"></span>
        )}
      </button>
    );
  });

  return (
    <div className={`bg-white rounded-[2rem] p-6 shadow-xl border border-gray-100/50 w-full ${className}`}>
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-200 text-gray-600 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={nextMonth} className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-200 text-gray-600 transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Days header */}
      <div className="grid grid-cols-7 gap-y-2 gap-x-1 justify-items-center mb-2">
        {dayNames.map((d) => (
          <div key={d} className="w-10 text-center text-xs font-bold text-gray-400 uppercase tracking-widest">{d}</div>
        ))}
      </div>

      {/* Calendar Grid (Animated Slider) */}
      <div className="relative overflow-hidden h-[220px]">
        <AnimatePresence custom={direction} initial={false}>
          <motion.div
            key={currentMonth.toISOString()}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0 grid grid-cols-7 gap-y-2 gap-x-1 justify-items-center auto-rows-min"
          >
            {blanks}
            {days}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* AI Assistant Hook */}
      {showAIButton && (
        <div className="mt-4 pt-4 border-t border-gray-100">
           <button 
             onClick={onAIFindSlot}
             disabled={aiLoading}
             className="w-full flex items-center justify-center gap-2 py-3 rounded-xl hover:opacity-90 transition-all font-bold text-sm bg-gradient-to-r from-[#2B4054] to-[#1B2936] text-white shadow-lg overflow-hidden relative group"
           >
              {aiLoading ? (
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                   <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin"></div>
                   <span>Finding optimal slot...</span>
                 </motion.div>
              ) : (
                <>
                  <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  <Sparkles className="w-4 h-4 text-[#F26841]" />
                  <span>Autopilot: Find Slot</span>
                </>
              )}
           </button>
           <p className="text-center text-[11px] text-gray-400 mt-2">AI syncs with all board member availabilities to suggest a time.</p>
        </div>
      )}

    </div>
  );
}
