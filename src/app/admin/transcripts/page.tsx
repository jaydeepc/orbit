"use client";

import { useState } from "react";
import { MockMeetings } from "@/lib/mockData";
import { ArrowLeft, FileAudio, UploadCloud, CheckCircle2, ChevronRight, X, Loader2, PlayCircle, FileText } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function TranscriptsManager() {
  const completedMeetings = MockMeetings.filter(m => m.status === "Completed");
  const [selectedMeeting, setSelectedMeeting] = useState<string | null>(null);

  const [uploads, setUploads] = useState<{ id: string, name: string, status: 'uploading' | 'processing' | 'completed', progress: number }[]>([]);

  const handleSimulatedUpload = () => {
    const newId = Date.now().toString();
    const newFile = { id: newId, name: `Transcript_Part_${uploads.length + 1}.mp4`, status: 'uploading' as const, progress: 0 };
    setUploads([...uploads, newFile]);

    // Simulate progress
    let prog = 0;
    const interval = setInterval(() => {
       prog += Math.random() * 20;
       if (prog >= 100) {
         clearInterval(interval);
         setUploads(prev => prev.map(f => f.id === newId ? { ...f, status: 'processing', progress: 100 } : f));
         
         // Simulate processing via AI
         setTimeout(() => {
            setUploads(prev => prev.map(f => f.id === newId ? { ...f, status: 'completed' } : f));
         }, 3000);
       } else {
         setUploads(prev => prev.map(f => f.id === newId ? { ...f, progress: Math.min(prog, 100) } : f));
       }
    }, 500);
  };

  const removeUpload = (id: string) => {
    setUploads(uploads.filter(u => u.id !== id));
  };

  return (
    <div className="flex-1 w-full bg-[#FCFCFD] min-h-screen pb-20">
       {/* Admin specific header */}
       <div className="bg-piramal-main-blue text-white py-6 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-brand opacity-10"></div>
        <div className="max-w-[1200px] mx-auto relative z-10 flex items-center justify-between">
           <div>
             <span className="text-xs font-bold text-orange-400 tracking-wider uppercase mb-1 block">Company Secretary View</span>
             <h1 className="text-2xl font-bold">Manage Meeting Transcripts</h1>
           </div>
           <Link href="/" className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors backdrop-blur-sm">
             Back to Dashboard
           </Link>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-10">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           
           {/* Left Sidebar: Select Meeting */}
           <div className="col-span-1 space-y-4">
              <h3 className="font-bold text-gray-900 mb-4 px-2">Completed Meetings</h3>
              {completedMeetings.map(meeting => (
                 <button 
                   key={meeting.id}
                   onClick={() => setSelectedMeeting(meeting.id)}
                   className={`w-full text-left p-5 rounded-2xl border transition-all ${selectedMeeting === meeting.id ? 'bg-blue-50 border-piramal-main-blue shadow-md' : 'bg-white border-gray-100 hover:border-gray-300'}`}
                 >
                    <div className="flex items-start justify-between">
                       <h4 className={`font-bold text-sm ${selectedMeeting === meeting.id ? 'text-piramal-main-blue' : 'text-gray-900'} leading-tight pr-4`}>{meeting.title}</h4>
                       {meeting.hasTranscripts && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                    </div>
                    <p className="text-xs font-semibold text-gray-400 mt-2 flex items-center gap-1.5"><FileAudio className="w-3.5 h-3.5" /> {new Date(meeting.date).toDateString()}</p>
                 </button>
              ))}
           </div>

           {/* Right Panel: Uploader */}
           <div className="col-span-1 md:col-span-2">
              <AnimatePresence mode="wait">
                 {selectedMeeting ? (
                    <motion.div key="uploader" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 h-full">
                       {(() => {
                          const activeMeeting = completedMeetings.find(m => m.id === selectedMeeting);
                          return (
                            <>
                              <div className="mb-8 border-b border-gray-100 pb-6">
                                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">{activeMeeting?.title}</h2>
                                <p className="text-gray-500 text-sm">Upload audio or video recordings from this meeting. AI will process the transcripts to generate intelligent insights for board members.</p>
                              </div>

                              {/* Upload Area */}
                              <div 
                                onClick={handleSimulatedUpload}
                                className="w-full border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50/50 hover:bg-blue-50/50 hover:border-piramal-main-blue/30 transition-all flex flex-col items-center justify-center py-16 cursor-pointer group mb-8"
                              >
                                <div className="w-16 h-16 rounded-full bg-blue-100 text-piramal-main-blue flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                  <UploadCloud className="w-8 h-8" />
                                </div>
                                <p className="font-bold text-gray-700 mb-1 text-lg">Upload Meeting Part</p>
                                <p className="text-sm text-gray-500 text-center max-w-sm">Drag and drop MP3, MP4, or WAV files. <br/>You can upload long meetings in multiple chunked parts.</p>
                              </div>

                              {/* Upload Progress Queue */}
                              {uploads.length > 0 && (
                                <div className="space-y-4">
                                  <h4 className="font-bold text-sm text-gray-900 mb-2">Processing Pipeline</h4>
                                  {uploads.map(file => (
                                     <div key={file.id} className="p-4 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col gap-3">
                                        <div className="flex items-center justify-between">
                                           <div className="flex items-center gap-3">
                                              {file.name.includes("mp4") ? <PlayCircle className="w-5 h-5 text-gray-500" /> : <FileText className="w-5 h-5 text-gray-500" />}
                                              <span className="font-bold text-sm text-gray-900">{file.name}</span>
                                           </div>
                                           <button onClick={() => removeUpload(file.id)} className="text-gray-400 hover:text-red-500"><X className="w-4 h-4" /></button>
                                        </div>
                                        
                                        <div className="flex items-center gap-4">
                                           <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                              <motion.div 
                                                className={`h-full ${file.status === 'completed' ? 'bg-emerald-500' : 'bg-piramal-main-blue'}`}
                                                initial={{ width: 0 }}
                                                animate={{ width: `${file.progress}%` }}
                                              />
                                           </div>
                                           <span className="text-xs font-bold text-gray-500 w-24 text-right flex items-center justify-end gap-1.5">
                                              {file.status === 'uploading' && <>{Math.round(file.progress)}%</>}
                                              {file.status === 'processing' && <><Loader2 className="w-3 h-3 animate-spin"/> Processing</>}
                                              {file.status === 'completed' && <><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Saved</>}
                                           </span>
                                        </div>
                                     </div>
                                  ))}
                                  
                                  {uploads.every(u => u.status === 'completed') && (
                                     <div className="mt-6 bg-emerald-50 text-emerald-700 p-4 rounded-xl border border-emerald-100 flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 mt-0.5" />
                                        <div>
                                          <p className="font-bold text-sm">Intelligence Integration Complete</p>
                                          <p className="text-xs mt-1">These transcripts have been merged. Board members can now use the AI Meeting Intelligence tool to query data from this event.</p>
                                        </div>
                                     </div>
                                  )}
                                </div>
                              )}
                            </>
                          );
                       })()}
                    </motion.div>
                 ) : (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center p-12 text-center text-gray-400">
                       <FileAudio className="w-12 h-12 mb-4 opacity-50" />
                       <p className="font-semibold text-lg text-gray-500">Select a meeting from the archive</p>
                       <p className="text-sm mt-2 max-w-xs">Upload transcripts for past events to unlock semantic search and AI insights.</p>
                    </motion.div>
                 )}
              </AnimatePresence>
           </div>
        </div>

      </div>
    </div>
  );
}
