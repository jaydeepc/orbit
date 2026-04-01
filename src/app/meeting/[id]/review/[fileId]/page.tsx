"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ZoomIn, ZoomOut, MessageSquare, Download, Share2, MoreVertical, Send, CheckCircle2, ChevronRight, ChevronLeft, Flag, PlusCircle, X } from "lucide-react";
import { MockMeetings, MockUser, MockActionItems } from "@/lib/mockData";
import { motion, AnimatePresence } from "framer-motion";

export default function DocumentReviewer({ 
  params,
  searchParams
}: { 
  params: Promise<{ id: string, fileId: string }>,
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { id, fileId } = React.use(params);
  const searchValues = React.use(searchParams);
  const actionId = searchValues.actionId as string;
  
  const linkedAction = actionId ? MockActionItems.find(a => a.id === actionId) : null;

  const meeting = MockMeetings.find(m => m.id === id);
  const document = MockMeetings.flatMap(m=>m.documents).find(d => d.id === fileId);

  const [activeSlide, setActiveSlide] = useState(1);
  const totalSlides = document?.pages || 10;
  
  const [comments, setComments] = useState([
    { id: "c1", slide: 1, author: "Gautam Piramal", avatar: "bg-blue-600", text: "The Q3 numbers here look solid, but we should highlight the AI integration savings more prominently before sending.", time: "2 hours ago", status: "open", replies: [], x: 45, y: 65 },
    { id: "c2", slide: 1, author: "Nandini R.", avatar: "bg-purple-600", text: "Agreed. I can pull the specific automation metrics for this slide.", time: "1 hour ago", status: "open", replies: [
      { id: "r1", author: "Gautam Piramal", avatar: "bg-blue-600", text: "Perfect, please update before the 4 PM sync.", time: "45 mins ago" }
    ], x: 80, y: 75 },
  ] as { id: string, slide: number, author: string, avatar: string, text: string, time: string, status: string, replies: any[], x?: number, y?: number }[]);

  const [newComment, setNewComment] = useState("");
  const [isCommentMode, setIsCommentMode] = useState(false);
  const [tempPin, setTempPin] = useState<{x: number, y: number} | null>(null);
  const [tempCommentText, setTempCommentText] = useState("");
  const [hoveredCommentId, setHoveredCommentId] = useState<string | null>(null);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isCommentMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setTempPin({ x, y });
  };

  const submitInlineComment = () => {
    if (!tempCommentText.trim() || !tempPin) return;
    setComments([...comments, {
      id: `c${Date.now()}`,
      slide: activeSlide,
      author: MockUser.name,
      avatar: MockUser.avatarBg,
      text: tempCommentText,
      time: "Just now",
      status: "open",
      replies: [],
      x: tempPin.x,
      y: tempPin.y
    }]);
    setTempPin(null);
    setTempCommentText("");
    setIsCommentMode(false);
  };

  if (!meeting || !document) return <div className="p-10 text-center text-gray-500 font-bold">Document Access Error.</div>;

  const slideComments = comments.filter(c => c.slide === activeSlide);

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    setComments([...comments, {
      id: `c${Date.now()}`,
      slide: activeSlide,
      author: MockUser.name,
      avatar: "bg-piramal-main-orange",
      text: newComment,
      time: "Just now",
      status: "open",
      replies: [],
      x: undefined,
      y: undefined
    }]);
    setNewComment("");
  };

  return (
    <div className="flex flex-col h-[calc(100vh-72px)] w-full overflow-hidden bg-[#FAFAFA] text-gray-900 border-t border-gray-200/50">
      
      {linkedAction && (
        <div className="bg-green-600 text-white px-6 py-3 flex items-center justify-between shrink-0 shadow-md relative z-20">
          <div className="flex items-center gap-3">
             <CheckCircle2 className="w-5 h-5" />
             <span className="font-bold text-sm">Action Item Review Context: <span className="font-normal opacity-90">{linkedAction.task}</span></span>
          </div>
          <div className="flex items-center gap-3">
             <button className="bg-white/20 hover:bg-white/30 px-4 py-1.5 rounded-lg text-sm font-bold transition-colors">Request Changes</button>
             <Link href="/action-items">
               <button className="bg-white text-green-700 hover:bg-gray-50 px-4 py-1.5 rounded-lg text-sm font-bold shadow-sm transition-colors">Approve & Complete Task</button>
             </Link>
          </div>
        </div>
      )}

      {/* Top Toolbar - Light Premium Mode */}
      <div className="h-16 bg-white/95 backdrop-blur-xl border-b border-gray-200 flex items-center justify-between px-6 shrink-0 z-10 w-full relative shadow-sm">
        <div className="flex items-center gap-6">
          <Link href={`/meeting/${id}`}>
            <button className="p-2.5 hover:bg-gray-100 rounded-xl text-gray-500 hover:text-gray-900 transition-all border border-transparent hover:border-gray-200">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
          <div className="h-8 w-px bg-gray-200"></div>
          <div>
            <h1 className="text-xl font-extrabold text-[#2B4054] leading-tight truncate max-w-[500px] tracking-tight">
              {document.title}
            </h1>
            <p className="text-xs font-bold text-gray-500 mt-0.5 tracking-wider uppercase">{document.type} • {document.pages} Pages • <span className="text-piramal-main-blue">Viewing Slide {activeSlide}</span></p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {document.type === 'pptx' && (
             <a href={document.fileUrl} download className="text-xs bg-gray-50 text-gray-600 border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-100 transition-all flex items-center gap-2 font-bold shadow-sm">
               <Download className="w-4 h-4" /> Original PPTX
             </a>
          )}
          <div className="h-8 w-px bg-gray-200 mx-2"></div>
          <div className="flex bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
            <button className="p-1.5 text-gray-400 hover:text-piramal-main-blue hover:bg-blue-50 rounded-lg transition-colors" title="Zoom Out">
               <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-gray-700 min-w-[50px] text-center self-center tracking-widest">85%</span>
            <button className="p-1.5 text-gray-400 hover:text-piramal-main-blue hover:bg-blue-50 rounded-lg transition-colors" title="Zoom In">
               <ZoomIn className="w-4 h-4" />
            </button>
          </div>
          <div className="h-8 w-px bg-gray-200 mx-2"></div>
          <button 
            onClick={() => setIsCommentMode(!isCommentMode)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 border ${isCommentMode ? 'bg-emerald-50 text-emerald-600 border-emerald-200 shadow-sm' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
          >
             <PlusCircle className="w-4 h-4" /> {isCommentMode ? 'Click to Pin' : 'Add Annotation'}
          </button>
          <button className="bg-[#2B4054] hover:bg-[#1B2936] text-white px-5 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 shadow-md ml-2 border border-[#1B2936]">
             <Share2 className="w-4 h-4" /> Share
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-brand opacity-[0.03] rounded-full blur-[100px] -translate-y-1/2 pointer-events-none z-0"></div>

        {/* Left Sidebar: Thumbnails - Light */}
        <div className="w-52 bg-white border-r border-gray-200 overflow-y-auto hidden md:flex flex-col py-6 gap-6 px-4 shrink-0 custom-scrollbar z-10 shadow-[4px_0_24px_-12px_rgba(0,0,0,0.05)]">
           {Array.from({ length: totalSlides }).map((_, idx) => {
             const slideNum = idx + 1;
             const isDocActive = slideNum === activeSlide;
             return (
               <div key={slideNum} onClick={() => setActiveSlide(slideNum)} className="flex flex-col items-center gap-3 cursor-pointer group">
                  <div className={`w-full aspect-[16/9] rounded-xl border-2 shadow-2xl transition-all relative overflow-hidden ${isDocActive ? 'border-piramal-main-orange ring-4 ring-piramal-main-orange/20 scale-105' : 'border-white/10 group-hover:border-white/30'}`}>
                     <div className="absolute inset-0 bg-white m-0.5 rounded-lg flex items-center justify-center">
                        <div className="w-full h-1/4 bg-gray-100 absolute top-0"></div>
                     </div>
                  </div>
                  <span className={`text-[11px] font-bold uppercase tracking-widest ${isDocActive ? 'text-piramal-main-blue' : 'text-gray-400'}`}>Slide {slideNum}</span>
               </div>
             )
           })}
        </div>

        {/* Center: Slide Canvas */}
        <div className="flex-1 overflow-y-auto flex flex-col justify-center items-center py-12 relative z-10 custom-scrollbar">
          
          <div className="absolute bottom-8 z-20 flex items-center justify-center gap-4 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-full border border-gray-200 shadow-xl">
             <button onClick={() => setActiveSlide(prev => Math.max(1, prev - 1))} className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors disabled:opacity-30" disabled={activeSlide === 1}><ChevronLeft className="w-5 h-5" /></button>
             <div className="w-px h-6 bg-gray-200 mx-2"></div>
             <span className="text-sm font-bold text-[#2B4054] min-w-[100px] text-center tracking-widest uppercase">Slide {activeSlide}</span>
             <div className="w-px h-6 bg-gray-200 mx-2"></div>
             <button onClick={() => setActiveSlide(prev => Math.min(totalSlides, prev + 1))} className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition-colors disabled:opacity-30" disabled={activeSlide === totalSlides}><ChevronRight className="w-5 h-5" /></button>
          </div>

          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-[90%] max-w-[1024px] aspect-[16/9] bg-white rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-200 relative overflow-hidden text-gray-900 group"
          >
            {/* Slide Content Mock rendering - Premium Corporate Style */}
            <div className="w-full h-full p-12 flex flex-col justify-between">
              <div>
                <div className="w-20 h-1.5 bg-piramal-main-blue mb-10 rounded-full shadow-sm"></div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#2B4054] font-sans tracking-tight mb-4">Financial Performance Q3 & Strategy Outlook</h2>
                <p className="text-xl text-gray-500 font-medium">Slide {activeSlide} • Core Analysis & Roadmap Tracking</p>
              </div>
              
              <div className="flex-1 mt-10 grid grid-cols-2 gap-10">
                 <div className="bg-gray-50 rounded-2xl border border-gray-100 p-8 flex flex-col justify-center relative shadow-sm">
                   <div className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Revenue Growth</div>
                   <div className="text-6xl font-extrabold text-[#2B4054] tracking-tighter">+15.4%</div>
                   <div className="mt-4 text-sm text-gray-500 font-medium border-t border-gray-200/60 pt-4">Exceeds Q2 projections by 3.2% largely driven by new credit pipeline.</div>
                 </div>
                 <div className="bg-gradient-to-br from-orange-50 to-orange-100/30 rounded-2xl border border-orange-100 p-8 flex flex-col justify-center relative shadow-sm overflow-hidden">
                   <div className="absolute top-0 right-0 w-full h-full bg-gradient-brand opacity-5"></div>
                   <div className="relative z-10">
                     <div className="text-sm font-bold text-orange-600 uppercase tracking-widest mb-2 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-orange-500"></div> AI Integration Savings</div>
                     <div className="text-6xl font-extrabold text-[#F26841] tracking-tighter">$1.2M</div>
                     <div className="mt-4 text-sm text-orange-800/60 font-medium border-t border-orange-200/50 pt-4">Estimated OPEX savings across processing centers due to automated verification.</div>
                   </div>
                 </div>
              </div>

              <div className="mt-12 pt-6 flex items-center justify-between border-t border-gray-100">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-lg bg-[#2B4054] flex items-center justify-center text-xs text-white font-bold shadow-md">O</div>
                   <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">ORBIT • Q3 Board Pack</span>
                </div>
                <div className="text-sm font-black text-gray-400">0{activeSlide}</div>
              </div>
            </div>

            {/* Simulated interactive annotation pins */}
            {slideComments.map(comment => (
              comment.x !== undefined && comment.y !== undefined ? (
                <div 
                  key={`pin-${comment.id}`}
                  className="absolute z-40 transition-all duration-300"
                  style={{ left: `${comment.x}%`, top: `${comment.y}%`, transform: 'translate(-50%, -50%)' }}
                  onMouseEnter={() => setHoveredCommentId(comment.id)}
                  onMouseLeave={() => setHoveredCommentId(null)}
                >
                   <motion.div 
                     animate={hoveredCommentId === comment.id ? { scale: 1.2, y: -5 } : { scale: 1, y: 0 }}
                     className={`w-10 h-10 ${hoveredCommentId === comment.id ? 'bg-emerald-500 ring-emerald-500/30' : 'bg-piramal-main-orange ring-orange-500/20'} rounded-full shadow-lg flex items-center justify-center cursor-pointer border-2 border-white ring-8 transition-colors`}
                   >
                     <MessageSquare className="w-4 h-4 text-white" />
                   </motion.div>
                </div>
              ) : null
            ))}

            {/* Temp Pin & Comment Popover */}
            <AnimatePresence>
              {tempPin && (
                 <div className="absolute z-50" style={{ left: `${tempPin.x}%`, top: `${tempPin.y}%` }}>
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -translate-x-1/2 -translate-y-1/2">
                       <div className="w-8 h-8 bg-piramal-main-blue rounded-full flex items-center justify-center border-2 border-white shadow-xl ring-4 ring-blue-500/20">
                         <MessageSquare className="w-3 h-3 text-white" />
                       </div>
                    </motion.div>
                    
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }} 
                      animate={{ opacity: 1, y: 20, scale: 1 }} 
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute -translate-x-1/2 mt-2 bg-[#222] border border-[#333] rounded-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] p-3 w-[300px]"
                    >
                       <textarea
                         autoFocus
                         rows={2}
                         value={tempCommentText}
                         onChange={e => setTempCommentText(e.target.value)}
                         placeholder="Leave a comment..."
                         className="w-full bg-[#1A1A1A] border border-[#333] rounded-lg p-2.5 text-sm text-gray-200 placeholder:text-gray-500 resize-none outline-none focus:border-piramal-main-orange/50 transition-colors"
                       />
                       <div className="flex items-center justify-end gap-2 mt-2">
                          <button 
                            onClick={() => { setTempPin(null); setTempCommentText(""); setIsCommentMode(false); }}
                            className="text-gray-400 hover:text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
                          >
                            Cancel
                          </button>
                          <button 
                            onClick={submitInlineComment}
                            disabled={!tempCommentText.trim()}
                            className="bg-[#333] hover:bg-[#444] disabled:opacity-50 text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-colors"
                          >
                            Add Comment
                          </button>
                       </div>
                    </motion.div>
                 </div>
              )}
            </AnimatePresence>
            
            {/* Invisible clicking area overlay for adding pins */}
            {isCommentMode && !tempPin && (
              <div 
                 className="absolute inset-0 z-30 cursor-crosshair bg-blue-500/5 mix-blend-multiply" 
                 onClick={handleCanvasClick}
                 title="Click anywhere to drop a pin"
              ></div>
            )}
            
          </motion.div>
        </div>

        {/* Right Sidebar: Comments - Light Premium */}
        <div className="w-80 lg:w-[400px] bg-white border-l border-gray-200 flex flex-col shrink-0 relative z-30 shadow-2xl">
          
          <div className="p-6 border-b border-gray-100 flex items-center justify-between z-10 shrink-0">
             <h3 className="font-extrabold text-[#2B4054] text-lg flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-piramal-main-blue" /> Annotations
             </h3>
             <span className="bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold px-2.5 py-1 rounded-full">{slideComments.length} Open</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-gray-50/50">
             {slideComments.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                   <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 border border-gray-200 shadow-inner">
                     <MessageSquare className="w-8 h-8 text-gray-400" />
                   </div>
                   <p className="text-gray-900 font-bold text-lg mb-2">No Annotations</p>
                   <p className="text-gray-500 font-medium text-sm">Click anywhere on the slide to drop a pin and start a discussion.</p>
                </div>
             ) : (
                <div className="space-y-6">
                  {slideComments.map(comment => (
                     <div 
                       key={comment.id} 
                       onMouseEnter={() => setHoveredCommentId(comment.id)}
                       onMouseLeave={() => setHoveredCommentId(null)}
                       className={`bg-white rounded-2xl border p-5 shadow-sm transition-all cursor-pointer ${hoveredCommentId === comment.id ? 'border-emerald-500/50 ring-2 ring-emerald-500/10 -translate-x-1' : 'border-gray-200 hover:border-piramal-main-blue/50 hover:shadow-md'}`}
                     >
                       <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                             <div className={`w-9 h-9 rounded-full ${comment.avatar} flex items-center justify-center text-xs text-white font-bold shadow-inner`}>
                               {comment.author.split(' ').map((n: string) => n[0]).join('')}
                             </div>
                             <div>
                               <div className="text-sm font-bold text-gray-900 leading-tight mb-0.5">{comment.author}</div>
                               <div className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">{comment.time}</div>
                             </div>
                          </div>
                          <button className="text-gray-400 hover:text-gray-900 transition-colors p-1"><MoreVertical className="w-5 h-5" /></button>
                       </div>
                       
                       <p className="text-sm text-gray-700 leading-relaxed font-medium">{comment.text}</p>
                       
                       <div className="mt-4 flex items-center gap-4 text-xs font-bold border-t border-gray-100 pt-4">
                         <button className="text-piramal-main-blue hover:text-blue-800 transition-colors">Reply Thread</button>
                         <button className="text-gray-500 hover:text-emerald-600 transition-colors flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Resolve</button>
                       </div>

                       {/* Replies */}
                       {comment.replies.length > 0 && (
                          <div className="mt-5 pl-4 border-l-2 border-gray-200 space-y-4">
                             {comment.replies.map(reply => (
                               <div key={reply.id} className="flex gap-3">
                                  <div className={`w-7 h-7 rounded-full shrink-0 ${reply.avatar} flex items-center justify-center text-[10px] text-white font-bold shadow-sm mt-0.5`}>
                                    {reply.author.split(' ').map((n: string) => n[0]).join('')}
                                  </div>
                                  <div>
                                    <div className="flex items-baseline gap-2 mb-1">
                                      <span className="text-xs font-bold text-gray-800">{reply.author}</span>
                                      <span className="text-[10px] text-gray-400 font-bold tracking-wider">{reply.time}</span>
                                    </div>
                                    <p className="text-sm text-gray-600 font-medium">{reply.text}</p>
                                  </div>
                               </div>
                             ))}
                          </div>
                       )}
                     </div>
                  ))}
                </div>
             )}
          </div>
          
          {/* Comment Input */}
          <div className="p-5 border-t border-gray-100 bg-white shrink-0 z-10 w-full mb-safe shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)]">
             <div className="flex items-start gap-4">
               <div className={`w-10 h-10 rounded-full shrink-0 ${MockUser.avatarBg} flex items-center justify-center text-sm text-white font-bold shadow-md`}>
                 {MockUser.initials}
               </div>
               <div className="flex-1 right-0 rounded-2xl border border-gray-200 bg-gray-50 focus-within:bg-white focus-within:border-piramal-main-blue focus-within:ring-4 focus-within:ring-blue-50 transition-all p-1.5 pb-2">
                 <textarea 
                   rows={2} 
                   className="w-full bg-transparent resize-none text-sm p-2 outline-none placeholder:text-gray-400 text-gray-900 font-medium"
                   placeholder="Type a new comment for Slide 1..."
                   value={newComment}
                   onChange={(e) => setNewComment(e.target.value)}
                   onKeyDown={(e) => {
                     if (e.key === 'Enter' && !e.shiftKey) {
                       e.preventDefault();
                       handleAddComment();
                     }
                   }}
                 ></textarea>
                 <div className="flex justify-between items-center px-2 mt-1 border-t border-gray-200/50 pt-2">
                    <button className="text-gray-400 hover:text-gray-600 transition-colors tooltip" title="Mark as actionable flag"><Flag className="w-4 h-4" /></button>
                    <button 
                      onClick={handleAddComment}
                      disabled={!newComment.trim()}
                      className="bg-[#2B4054] hover:bg-[#1B2936] disabled:bg-gray-200 disabled:text-gray-400 disabled:scale-100 text-white px-4 py-1.5 rounded-lg text-sm font-bold transition-all shadow-sm active:scale-95 flex items-center gap-2"
                    >
                      Post <Send className="w-3.5 h-3.5" />
                    </button>
                 </div>
               </div>
             </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}
