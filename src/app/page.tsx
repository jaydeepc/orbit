"use client";
import { useState } from "react";

import Link from "next/link";
import { Calendar as CalendarIcon, Clock, MapPin, ChevronRight, FileText, CheckCircle2, ArrowRight } from "lucide-react";
import { MockMeetings, MockActionItems } from "@/lib/mockData";
import { motion } from "framer-motion";
import Calendar from "@/components/Calendar";

export default function Dashboard() {
  const upcomingMeeting = MockMeetings.find(m => m.status !== 'Completed') || MockMeetings[0];
  const otherMeetings = MockMeetings.filter(m => m.status !== 'Completed' && m.id !== upcomingMeeting.id);
  const pastMeetings = MockMeetings.filter(m => m.status === 'Completed');
  const pendingActions = MockActionItems.filter(a => a.status !== 'Completed');

  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVars: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const [dbSelectedDate, setDbSelectedDate] = useState(new Date());

  // Collect scheduled dates from MockMeetings
  const highlightedDates = MockMeetings.map(m => {
     // MockMeetings has date formatting like "April 15, 2026", convert it loosely to YYYY-MM-DD
     // For mock purposes, just assume it's valid
     const d = new Date(m.date);
     return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  });

  return (
    <div className="flex-1 w-full bg-[#FCFCFD]">
      {/* Immersive Header */}
      <div className="relative w-full overflow-hidden bg-piramal-main-blue pt-16 pb-28 px-6 md:px-10 lg:px-12 text-white">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-brand opacity-20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-piramal-secondary-blue opacity-20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay"></div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="max-w-[1400px] mx-auto relative z-10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-blue-200 font-medium mb-2 tracking-wide text-sm uppercase">Board Member Portal</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-2 tracking-tight">Welcome back, Anand.</h1>
              <p className="text-blue-100 text-lg md:text-xl max-w-2xl font-light">
                You have <strong className="text-white font-semibold">1 upcoming board meeting</strong> and <strong className="text-white font-semibold">{pendingActions.length} pending action items</strong> requiring your attention today.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        variants={containerVars} initial="hidden" animate="show"
        className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-12 -mt-16 relative z-20 pb-20"
      >
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Area (Left 2 columns) */}
          <div className="xl:col-span-2 space-y-8">
            
            {/* Next Meeting Hero Card */}
            <motion.section variants={itemVars}>
              <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100/50 relative overflow-hidden group">
                <div className="relative z-10 flex flex-col gap-10">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-orange-50 text-piramal-main-orange text-sm font-bold tracking-wide uppercase mb-6 shadow-sm ring-1 ring-orange-100">
                        <span className="w-2 h-2 rounded-full bg-piramal-main-orange animate-pulse"></span>
                        Next Scheduled Action
                      </div>
                      <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-brand transition-all duration-300">
                        {upcomingMeeting.title}
                      </h3>
                      <p className="text-gray-500 text-lg max-w-xl leading-relaxed">{upcomingMeeting.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-gray-700 bg-gray-50/50 p-4 rounded-2xl border border-gray-100/50 backdrop-blur-sm self-start">
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm">
                      <CalendarIcon className="w-4 h-4 text-piramal-main-blue" />
                      {upcomingMeeting.date}
                    </div>
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm">
                      <Clock className="w-4 h-4 text-piramal-main-blue" />
                      {upcomingMeeting.time}
                    </div>
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm">
                      <MapPin className="w-4 h-4 text-piramal-main-blue" />
                      {upcomingMeeting.location}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                    <Link href={`/meeting/${upcomingMeeting.id}`}>
                      <button className="bg-piramal-main-orange hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold transition-all inline-flex items-center gap-2 shadow-[0_8px_20px_-6px_rgba(242,104,65,0.4)] hover:shadow-[0_12px_28px_-8px_rgba(242,104,65,0.6)] hover:-translate-y-0.5 text-lg">
                        Enter Boardroom <ArrowRight className="w-5 h-5 ml-1" />
                      </button>
                    </Link>
                    <div className="text-sm font-medium text-gray-500 flex items-center gap-2">
                       <div className="flex -space-x-2">
                         <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-blue-700">6</div>
                         <div className="w-8 h-8 rounded-full bg-green-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-green-700">1</div>
                         <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-500">+4</div>
                       </div>
                       Members Attending
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Action Items relocated to Main Column */}
            <motion.section variants={itemVars}>
              <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100/50 relative">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-2xl text-gray-900 flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-piramal-secondary-green" /> Needs Attention
                  </h3>
                  <span className="bg-red-100 text-red-700 text-sm font-bold px-3 py-1 rounded-full">{pendingActions.length} Pending Actions</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingActions.map(action => (
                     <div key={action.id} className="p-5 rounded-2xl bg-gray-50 border border-gray-100/80 hover:bg-white hover:shadow-lg hover:border-piramal-main-blue/20 transition-all cursor-pointer group flex flex-col justify-between h-full">
                       <div className="flex items-start justify-between gap-3 mb-4">
                         <p className="font-bold text-gray-900 leading-snug group-hover:text-piramal-main-blue transition-colors">
                           {action.task}
                         </p>
                         <div className={`shrink-0 w-2.5 h-2.5 rounded-full mt-1.5 ${action.priority === 'High' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]' : 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]'}`}></div>
                       </div>
                       <div className="flex items-center justify-between text-sm font-semibold text-gray-500 border-t border-gray-200/60 pt-4">
                         <span className="flex items-center gap-1.5"><CalendarIcon className="w-4 h-4" /> {new Date(action.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                         <span className="text-piramal-main-orange group-hover:underline flex items-center gap-1">Review <ArrowRight className="w-3.5 h-3.5" /></span>
                       </div>
                     </div>
                  ))}
                </div>
                <Link href="/action-items" className="mt-6 w-full py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-bold text-gray-700 hover:text-white hover:bg-piramal-main-blue hover:border-piramal-main-blue transition-all flex items-center justify-center gap-2">
                  View All Action Items <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.section>

            {/* Past Meetings & Insights */}
            {pastMeetings.length > 0 && (
              <motion.section variants={itemVars} className="pt-8">
                <div className="flex items-center justify-between mb-6 px-2 border-t border-gray-100 pt-8">
                  <h2 className="text-xl font-bold text-gray-500">Past Meetings & Insights</h2>
                </div>
                <div className="grid gap-4 opacity-80 hover:opacity-100 transition-opacity">
                  {pastMeetings.map(meeting => (
                    <Link href={`/meeting/${meeting.id}`} key={meeting.id}>
                      <div className="bg-gray-50/50 rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between group hover:shadow-md hover:bg-white transition-all cursor-pointer gap-6">
                         <div className="flex items-center gap-5">
                           <div className="w-16 h-16 rounded-2xl bg-gray-100 flex flex-col items-center justify-center shrink-0 transition-transform shadow-inner">
                              <span className="text-[11px] font-bold text-gray-500 mb-0.5 uppercase tracking-wider">{new Date(meeting.date).toLocaleString('default', { month: 'short' })}</span>
                              <span className="text-2xl font-extrabold text-gray-700 leading-none">{new Date(meeting.date).getDate()}</span>
                           </div>
                           <div>
                              <h4 className="font-bold text-gray-800 text-lg group-hover:text-piramal-main-blue transition-colors mb-1">{meeting.title}</h4>
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 font-medium">
                                {meeting.hasTranscripts ? (
                                   <span className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md text-xs font-bold border border-emerald-100"><CheckCircle2 className="w-3.5 h-3.5" /> Transcripts & AI Ready</span>
                                ) : (
                                   <span className="flex items-center gap-1.5 bg-gray-100 px-2 py-1 rounded-md text-xs font-semibold">Archived</span>
                                )}
                              </div>
                           </div>
                         </div>
                         <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0 group-hover:bg-piramal-main-blue group-hover:text-white transition-colors text-gray-400">
                           <ChevronRight className="w-5 h-5" />
                         </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.section>
            )}
            
          </div>

          {/* Sidebar / Insights Area */}
          <div className="space-y-8">
            
            {/* Agenda Command Center - Calendar + Future Feed */}
            <motion.section variants={itemVars} className="bg-white rounded-[2rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100/50 overflow-hidden flex flex-col h-full sticky top-24">
              <div className="bg-gradient-to-br from-piramal-main-blue to-[#1B2936] p-6 text-white">
                <h3 className="text-xl font-bold flex items-center justify-between">
                  Agenda Command Center <CalendarIcon className="w-5 h-5 text-blue-300" />
                </h3>
              </div>
              
              <div className="p-6 border-b border-gray-100 bg-gray-50/30">
                <Calendar 
                  selectedDate={dbSelectedDate} 
                  onSelectDate={setDbSelectedDate} 
                  highlightedDates={highlightedDates} 
                  className="w-full shadow-none border-none p-0 bg-transparent"
                />
              </div>

              {otherMeetings.length > 0 && (
                <div className="flex-1 overflow-y-auto p-6 bg-white space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Upcoming Schedule</h4>
                  {otherMeetings.map(meeting => (
                    <Link href={`/meeting/${meeting.id}`} key={meeting.id}>
                      <div className="p-4 rounded-2xl border border-gray-100 hover:border-piramal-main-orange hover:shadow-md transition-all group flex items-start gap-4 cursor-pointer mt-3">
                        <div className="flex flex-col items-center justify-center text-center shrink-0">
                           <span className="text-[10px] font-bold text-piramal-main-blue uppercase tracking-widest">{new Date(meeting.date).toLocaleString('default', { month: 'short' })}</span>
                           <span className="text-xl font-black text-gray-900 leading-none mt-1">{new Date(meeting.date).getDate()}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-sm text-gray-800 group-hover:text-piramal-main-orange transition-colors leading-snug">{meeting.title}</h4>
                          <div className="flex items-center gap-3 text-xs text-gray-500 font-semibold mt-2">
                             <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-gray-400" /> {meeting.time}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </motion.section>

          </div>
        </div>
      </motion.div>
    </div>
  );
}
