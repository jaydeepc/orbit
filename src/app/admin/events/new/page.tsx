"use client";

import { useState } from "react";
import { ArrowLeft, UploadCloud, Plus, CheckCircle2, Clock, MapPin, X, FileText, Loader2 } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Calendar from "@/components/Calendar";
import { MockBoardMembers } from "@/lib/mockData";

export default function NewEventWizard() {
  const [step, setStep] = useState(1);
  const totalSteps = 3;
  
  const [adminSelectedDate, setAdminSelectedDate] = useState(new Date());

  const [form, setForm] = useState({
    title: "", date: adminSelectedDate.toISOString().split('T')[0], time: "", location: "",
    attendees: [] as string[],
    agenda: [
      { id: 1, title: "Opening Remarks", time: "10:00 AM", speaker: "Chairman" }
    ],
    documents: [] as { name: string, type: string, size: string }[]
  });

  const handleDateChange = (date: Date) => {
    setAdminSelectedDate(date);
    setForm({...form, date: date.toISOString().split('T')[0]});
  };

  const toggleAttendee = (email: string) => {
    if (form.attendees.includes(email)) {
      setForm({ ...form, attendees: form.attendees.filter(e => e !== email) });
    } else {
      setForm({ ...form, attendees: [...form.attendees, email] });
    }
  };

  const addAllAttendees = () => {
    setForm({ ...form, attendees: MockBoardMembers.map(m => m.email) });
  };

  const addAgendaItem = () => {
    setForm({ ...form, agenda: [...form.agenda, { id: Date.now(), title: "", time: "", speaker: "" }] });
  };

  const removeAgendaItem = (id: number) => {
    setForm({ ...form, agenda: form.agenda.filter(a => a.id !== id) });
  };
  
  const handleDocUpload = () => {
    // Mocking an upload
    setForm({ ...form, documents: [...form.documents, { name: "New_Strategic_Deck.pptx", type: "pptx", size: "4.2 MB" }] });
  };

  const currentStepInfo = ["Basic Details", "Agenda & Decks", "Publish Meeting"][step - 1];

  return (
    <div className="flex-1 w-full bg-gray-50/50 min-h-screen pb-20">
      
      {/* Admin specific header */}
      <div className="bg-piramal-main-blue text-white py-6 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-brand opacity-10"></div>
        <div className="max-w-[1000px] mx-auto relative z-10 flex items-center justify-between">
           <div>
             <span className="text-xs font-bold text-orange-400 tracking-wider uppercase mb-1 block">Company Secretary View</span>
             <h1 className="text-2xl font-bold">Configure Board Meeting</h1>
           </div>
           <Link href="/" className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors backdrop-blur-sm">
             Exit Setup
           </Link>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-6 md:px-12 py-8">
         
         {/* Progress Bar */}
         <div className="mb-10 relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-piramal-main-orange"
                initial={{ width: '0%' }}
                animate={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="relative flex justify-between">
               {[1, 2, 3].map(s => {
                 const isActive = s === step;
                 const isCompleted = s < step;
                 return (
                   <div key={s} className="flex flex-col items-center gap-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-sm ring-4 ring-gray-50 ${isActive ? 'bg-piramal-main-blue text-white scale-110' : isCompleted ? 'bg-piramal-main-orange text-white' : 'bg-white text-gray-400 border border-gray-200'}`}>
                        {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : s}
                      </div>
                      <span className={`text-xs font-bold uppercase tracking-wider ${isActive ? 'text-piramal-main-blue' : isCompleted ? 'text-piramal-main-orange' : 'text-gray-400'}`}>
                         {["Details", "Agenda & Decks", "Publish"][s-1]}
                      </span>
                   </div>
                 )
               })}
            </div>
         </div>

         {/* Form Area */}
         <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100/80">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-8 border-b border-gray-100 pb-4">Step {step}: {currentStepInfo}</h2>
            
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Meeting Title</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Q3 Strategic Alignment"
                        value={form.title}
                        onChange={e => setForm({...form, title: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-piramal-main-blue outline-none transition-all"
                      />
                    </div>
                    
                    <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-2">Location Modality</label>
                       <select 
                         value={form.location}
                         onChange={e => setForm({...form, location: e.target.value})}
                         className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-piramal-main-blue outline-none transition-all appearance-none"
                       >
                         <option value="">Select location or Virtual link</option>
                         <option value="Mumbai HQ - Boardroom A">Mumbai HQ - Boardroom A</option>
                         <option value="Virtual - Microsoft Teams">Virtual - Microsoft Teams</option>
                         <option value="Hybrid - HQ + Teams">Hybrid - HQ + Teams</option>
                       </select>
                    </div>

                    <div className="md:col-span-2">
                       <label className="block text-sm font-semibold text-gray-700 mb-4">Date & Time Selection</label>
                       <div className="flex flex-col md:flex-row gap-6 items-start">
                          <Calendar 
                             selectedDate={adminSelectedDate} 
                             onSelectDate={handleDateChange} 
                             className="shrink-0 w-full md:max-w-sm"
                          />
                          <div className="flex-1 space-y-4 w-full">
                             <div className="bg-gray-50 border border-gray-100 p-6 rounded-2xl flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                                  <Clock className="w-5 h-5 text-gray-600" />
                                </div>
                                <div className="w-full">
                                   <label className="block text-sm font-semibold text-gray-700 mb-2">Start & End Time</label>
                                   <input 
                                     type="time" 
                                     value={form.time}
                                     onChange={e => setForm({...form, time: e.target.value})}
                                     className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-piramal-main-blue outline-none transition-all mb-2"
                                   />
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>

                    {/* Attendees Selection */}
                    <div className="md:col-span-2 pt-4 border-t border-gray-100">
                       <div className="flex items-center justify-between mb-4">
                         <label className="block text-sm font-semibold text-gray-700">Invite Attendees</label>
                         <button 
                           onClick={addAllAttendees} 
                           className="text-xs font-bold text-piramal-main-blue hover:underline"
                         >
                           + Add All Board Members
                         </button>
                       </div>
                       
                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                         {MockBoardMembers.map(member => {
                           const isSelected = form.attendees.includes(member.email);
                           return (
                             <div 
                               key={member.id}
                               onClick={() => toggleAttendee(member.email)}
                               className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${isSelected ? 'bg-blue-50 border-piramal-main-blue shadow-sm' : 'bg-white border-gray-200 hover:border-gray-300'}`}
                             >
                               <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${isSelected ? 'bg-piramal-main-blue border-piramal-main-blue text-white' : 'border-gray-300 bg-white'}`}>
                                 {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                               </div>
                               <div className="overflow-hidden">
                                 <p className="text-sm font-bold text-gray-900 truncate">{member.name}</p>
                                 <p className="text-xs text-gray-500 truncate">{member.email}</p>
                               </div>
                             </div>
                           );
                         })}
                       </div>
                       {form.attendees.length > 0 && (
                         <p className="text-xs text-gray-500 mt-3">{form.attendees.length} members selected to receive invitations and dashboard updates.</p>
                       )}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                   
                   {/* Agenda Builder */}
                   <section>
                     <div className="flex items-center justify-between mb-4">
                       <label className="block text-sm font-bold text-gray-700">Agenda Builder</label>
                       <button onClick={addAgendaItem} className="text-xs font-bold text-piramal-main-orange bg-orange-50 px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-orange-100 transition-colors">
                         <Plus className="w-3.5 h-3.5" /> Add Item
                       </button>
                     </div>
                     <div className="space-y-3">
                       {form.agenda.map((item, index) => (
                         <div key={item.id} className="flex flex-wrap md:flex-nowrap gap-3 items-center bg-gray-50 p-3 rounded-xl border border-gray-200 relative group">
                            <span className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 font-bold text-xs flex items-center justify-center shrink-0">{index+1}</span>
                            <input type="text" placeholder="Item Title" className="flex-1 min-w-[200px] bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-piramal-main-orange outline-none" defaultValue={item.title} />
                            <input type="text" placeholder="Time" className="w-24 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-piramal-main-orange outline-none" defaultValue={item.time} />
                            <input type="text" placeholder="Speaker" className="w-32 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-piramal-main-orange outline-none" defaultValue={item.speaker} />
                            <button onClick={() => removeAgendaItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1"><X className="w-4 h-4" /></button>
                         </div>
                       ))}
                     </div>
                   </section>

                   <hr className="border-gray-100" />

                   {/* Deck Upload */}
                   <section>
                      <label className="block text-sm font-bold text-gray-700 mb-4">Attach Pre-read Materials</label>
                      <div onClick={handleDocUpload} className="w-full border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50 hover:bg-gray-50 hover:border-piramal-main-blue/30 transition-all flex flex-col items-center justify-center py-12 cursor-pointer group">
                        <div className="w-16 h-16 rounded-full bg-blue-50 text-piramal-secondary-blue flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <UploadCloud className="w-8 h-8" />
                        </div>
                        <p className="font-bold text-gray-700 mb-1 text-lg">Click or drag decks to upload</p>
                        <p className="text-sm text-gray-500">Supports PDF, PPTX, DOCX (Max 100MB)</p>
                      </div>

                      {form.documents.length > 0 && (
                        <div className="mt-4 space-y-2">
                           {form.documents.map((doc, i) => (
                             <div key={i} className="flex items-center gap-4 bg-white border border-gray-200 p-3 rounded-xl shadow-sm">
                               <FileText className="w-5 h-5 text-piramal-main-orange" />
                               <div className="flex-1">
                                 <p className="text-sm font-bold text-gray-900">{doc.name}</p>
                                 <p className="text-xs text-gray-500">{doc.size}</p>
                               </div>
                               <button className="text-gray-400 hover:text-red-500"><X className="w-4 h-4" /></button>
                             </div>
                           ))}
                        </div>
                      )}
                   </section>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col items-center justify-center text-center py-10 space-y-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-brand flex items-center justify-center text-white mb-2 shadow-xl shadow-orange-500/20">
                      <FileText className="w-10 h-10" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-extrabold text-piramal-main-blue mb-2 tracking-tight">Ready to Publish</h3>
                      <p className="text-gray-500 max-w-md mx-auto">The meeting &quot;{form.title || 'Untitled'}&quot; is fully configured. Publishing will instantly notify all board members and grant access to the pre-read materials.</p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-2xl p-6 w-full max-w-sm border border-gray-200 text-left">
                       <div className="flex justify-between items-center mb-3">
                         <span className="text-sm font-bold text-gray-500">Agendas</span>
                         <span className="font-bold text-piramal-main-blue">{form.agenda.length}</span>
                       </div>
                       <div className="flex justify-between items-center">
                         <span className="text-sm font-bold text-gray-500">Documents Attached</span>
                         <span className="font-bold text-piramal-main-blue">{form.documents.length}</span>
                       </div>
                    </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Actions */}
            <div className={`mt-12 flex ${step > 1 ? 'justify-between' : 'justify-end'} border-t border-gray-100 pt-6`}>
               {step > 1 && (
                 <button onClick={() => setStep(step - 1)} className="px-6 py-3 font-bold text-gray-500 hover:text-gray-800 hover:bg-gray-50 rounded-xl transition-colors">
                   Back
                 </button>
               )}
               
               {step < totalSteps ? (
                 <button onClick={() => setStep(step + 1)} className="px-8 py-3 bg-piramal-main-blue hover:bg-blue-900 text-white font-bold rounded-xl transition-all shadow-md flex items-center gap-2">
                   Next Step <ArrowLeft className="w-4 h-4 rotate-180" />
                 </button>
               ) : (
                 <Link href="/">
                   <button className="px-10 py-3 bg-gradient-brand hover:opacity-90 text-white font-bold rounded-xl transition-all shadow-[0_8px_20px_rgba(242,104,65,0.3)] hover:shadow-lg flex items-center gap-2 text-lg">
                     Publish Board Meeting
                   </button>
                 </Link>
               )}
            </div>

         </div>
      </div>
    </div>
  );
}
