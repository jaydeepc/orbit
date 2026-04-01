"use client";

import { Crown, Sparkles, TrendingUp, Users, CheckCircle2, ChevronRight, FileText, UploadCloud, CalendarPlus, Activity } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MockMeetings, MockActionItems } from "@/lib/mockData";

export default function AdminDashboard() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const pendingActions = MockActionItems.filter(a => a.status === 'Open');
  const upcomingMeetings = MockMeetings.filter(m => new Date(m.date) >= new Date());

  return (
    <div className="max-w-[1600px] mx-auto px-6 lg:px-10 py-8 lg:py-12 relative overflow-hidden">
       {/* Background Glow */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-brand opacity-5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
       
       <motion.div variants={containerVars} initial="hidden" animate="show">
          
          {/* Header */}
          <motion.div variants={itemVars} className="mb-10">
             <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 flex items-center justify-center shadow-inner">
                  <Crown className="w-5 h-5 text-piramal-main-blue" />
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Secretary Operations</h1>
             </div>
             <p className="text-gray-500 font-medium text-lg ml-14 group">
               Welcome back. The board is <span className="font-bold text-piramal-main-blue">84% ready</span> for the upcoming Q3 sync.
             </p>
          </motion.div>

          {/* Quick Stats Grid */}
          <motion.div variants={itemVars} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
             <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
               <div className="w-1 absolute inset-y-0 left-0 bg-emerald-500"></div>
               <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform"><CheckCircle2 className="w-6 h-6" /></div>
                  <div className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +12%</div>
               </div>
               <div>
                  <h3 className="text-3xl font-extrabold text-gray-900">84%</h3>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mt-1">Overall Readiness</p>
               </div>
             </div>

             <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
               <div className="w-1 absolute inset-y-0 left-0 bg-piramal-main-orange"></div>
               <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-piramal-main-orange group-hover:scale-110 transition-transform"><Activity className="w-6 h-6" /></div>
               </div>
               <div>
                  <h3 className="text-3xl font-extrabold text-gray-900">{pendingActions.length}</h3>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mt-1">Pending Actions</p>
               </div>
             </div>

             <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
               <div className="w-1 absolute inset-y-0 left-0 bg-blue-500"></div>
               <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform"><FileText className="w-6 h-6" /></div>
               </div>
               <div>
                  <h3 className="text-3xl font-extrabold text-gray-900">12</h3>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mt-1">Active Documents</p>
               </div>
             </div>

             <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
               <div className="w-1 absolute inset-y-0 left-0 bg-purple-500"></div>
               <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform"><Users className="w-6 h-6" /></div>
                  <div className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded-full flex items-center gap-1">Online</div>
               </div>
               <div>
                  <h3 className="text-3xl font-extrabold text-gray-900">7</h3>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mt-1">Board Members</p>
               </div>
             </div>
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
             
             {/* Left Column: Essential Workflows */}
             <div className="xl:col-span-2 space-y-8">
               
               <motion.section variants={itemVars}>
                  <div className="bg-gradient-to-br from-[#1B2936] to-[#0B101E] rounded-[2rem] p-8 lg:p-10 shadow-xl border border-white/5 relative overflow-hidden group min-h-[300px] flex flex-col justify-center text-white">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[50px] pointer-events-none group-hover:bg-white/10 transition-colors"></div>
                     <div className="absolute -bottom-20 -right-20 opacity-[0.03] pointer-events-none"><Crown className="w-96 h-96" /></div>
                     
                     <div className="relative z-10 max-w-xl">
                       <h2 className="text-3xl font-extrabold mb-4 tracking-tight">ORBIT Command Workflows</h2>
                       <p className="text-gray-300 font-medium text-lg leading-relaxed mb-8">
                         Initiate new board meetings, distribute agenda pre-reads, and manage AI transcriptions all from one central terminal.
                       </p>
                       <div className="flex flex-wrap gap-4">
                         <Link href="/admin/events/new">
                           <button className="bg-white text-[#0B101E] px-6 py-3.5 rounded-xl font-bold transition-all inline-flex items-center gap-2 hover:shadow-[0_8px_30px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 whitespace-nowrap">
                             <CalendarPlus className="w-5 h-5 flex-shrink-0" /> Plan New Meeting
                           </button>
                         </Link>
                         <Link href="/admin/transcripts">
                           <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3.5 rounded-xl font-bold transition-all inline-flex items-center gap-2 backdrop-blur-sm whitespace-nowrap">
                             <UploadCloud className="w-5 h-5 text-blue-300 flex-shrink-0" /> Process Transcripts <Sparkles className="w-3.5 h-3.5 text-piramal-main-orange ml-1 flex-shrink-0" />
                           </button>
                         </Link>
                       </div>
                     </div>
                  </div>
               </motion.section>

               <motion.section variants={itemVars}>
                  <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-xl text-gray-900">Upcoming Planned Meetings</h3>
                      <button className="text-sm font-bold text-piramal-main-blue hover:underline">View All</button>
                    </div>
                    
                    <div className="space-y-4">
                      {upcomingMeetings.map(meeting => (
                         <div key={meeting.id} className="p-4 rounded-2xl bg-gray-50 border border-gray-100/80 hover:bg-white hover:border-blue-100 hover:shadow-md transition-all flex items-center justify-between group">
                            <div>
                               <h4 className="font-bold text-gray-900 group-hover:text-piramal-main-blue transition-colors text-lg">{meeting.title}</h4>
                               <p className="text-sm text-gray-500 font-medium mt-1 uppercase tracking-widest">{new Date(meeting.date).toLocaleDateString()} • {meeting.location.split('-')[0]}</p>
                            </div>
                            <div className="flex items-center gap-6">
                               <div className="hidden sm:block text-right">
                                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Pre-read Open Rate</div>
                                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                                     <div className="h-full bg-emerald-500 w-[65%]"></div>
                                  </div>
                               </div>
                               <button className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center group-hover:bg-piramal-main-blue group-hover:text-white group-hover:border-piramal-main-blue transition-colors text-gray-400">
                                 <ChevronRight className="w-5 h-5" />
                               </button>
                            </div>
                         </div>
                      ))}
                    </div>
                  </div>
               </motion.section>

             </div>

             {/* Right Column: Tracking */}
             <div className="xl:col-span-1 space-y-8">
               <motion.section variants={itemVars} className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 h-full sticky top-24">
                 <h3 className="font-bold text-xl text-gray-900 mb-6 flex items-center gap-2">
                   Board Readiness <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                 </h3>
                 
                 <div className="space-y-6">
                   <div>
                     <div className="flex justify-between items-end mb-2">
                        <span className="font-bold text-gray-700">Financial Reports</span>
                        <span className="text-sm font-extrabold text-gray-900">100%</span>
                     </div>
                     <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-full rounded-full"></div>
                     </div>
                   </div>

                   <div>
                     <div className="flex justify-between items-end mb-2">
                        <span className="font-bold text-gray-700">Audit Sub-Committee</span>
                        <span className="text-sm font-extrabold text-gray-900">85%</span>
                     </div>
                     <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 w-[85%] rounded-full"></div>
                     </div>
                   </div>

                   <div>
                     <div className="flex justify-between items-end mb-2">
                        <span className="font-bold text-gray-700">HR Policies Deck</span>
                        <span className="text-sm font-extrabold text-gray-900">40%</span>
                     </div>
                     <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-piramal-main-orange w-[40%] rounded-full"></div>
                     </div>
                   </div>
                 </div>

                 <div className="mt-8 pt-6 border-t border-gray-100">
                    <button className="w-full py-3 rounded-xl bg-orange-50 text-orange-700 text-sm font-bold hover:bg-piramal-main-orange hover:text-white transition-colors">
                      Nudge Board Members
                    </button>
                 </div>
               </motion.section>
             </div>

          </div>

       </motion.div>
    </div>
  );
}
