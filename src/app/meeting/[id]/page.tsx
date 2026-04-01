import Link from "next/link";
import { ArrowLeft, Clock, MapPin, CalendarDays, CheckCircle2, ChevronRight, Download } from "lucide-react";
import { MockMeetings } from "@/lib/mockData";
import { notFound } from "next/navigation";
import AIAssistantWidget from "@/components/chat/AIAssistantWidget";

export default async function MeetingDetails({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const meeting = MockMeetings.find(m => m.id === resolvedParams.id);
  
  if (!meeting) return notFound();

  return (
    <div className="flex-1 w-full bg-[#FCFCFD]">
      
      {/* Immersive Header */}
      <div className="bg-piramal-main-blue pt-12 pb-24 px-6 md:px-10 lg:px-12 relative overflow-hidden text-white">
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-gradient-message opacity-20 rounded-full blur-[80px] -translate-y-1/2 pointer-events-none"></div>
        <div className="max-w-[1400px] mx-auto relative z-10 flex flex-col items-start gap-4">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-blue-200 hover:text-white mb-2 transition-colors font-semibold group">
             <div className="p-1.5 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors"><ArrowLeft className="w-4 h-4" /></div> 
             Back to Dashboard
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between w-full gap-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold tracking-widest uppercase mb-4 border border-white/20 backdrop-blur-sm shadow-sm relative overflow-hidden">
                <span className="w-2 h-2 rounded-full bg-piramal-main-orange animate-pulse relative z-10"></span>
                <span className="relative z-10">{meeting.status}</span>
                <div className="absolute inset-0 bg-gradient-brand opacity-30 z-0"></div>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-md">{meeting.title}</h1>
              <p className="text-blue-100 text-lg md:text-xl max-w-3xl leading-relaxed font-light">{meeting.description}</p>
            </div>
            
            <div className="flex flex-col gap-4 min-w-[280px] bg-white/10 backdrop-blur-md p-6 rounded-[1.5rem] border border-white/20 shadow-2xl shrink-0">
              <div className="flex items-center gap-3 text-sm text-white font-medium">
                <CalendarDays className="w-5 h-5 text-piramal-main-orange" /> {meeting.date}
              </div>
              <div className="flex items-center gap-3 text-sm text-white font-medium">
                <Clock className="w-5 h-5 text-piramal-main-orange" /> {meeting.time}
              </div>
              <div className="flex items-center gap-3 text-sm text-white font-medium">
                <MapPin className="w-5 h-5 text-piramal-main-orange" /> {meeting.location}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-12 -mt-16 relative z-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
           {/* Agenda Timeline */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-extrabold text-white mb-2 drop-shadow-sm">Meeting Agenda</h2>
            
            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100/50">
              <div className="relative border-l-2 border-gray-100/80 ml-4 space-y-12 pb-4 pt-2">
                {meeting.agendaItems.map((item: any) => (
                  <div key={item.id} className="relative pl-10 group cursor-default">
                    <div className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-white border-4 border-gray-200 group-hover:border-piramal-main-orange group-hover:scale-125 transition-all shadow-sm"></div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-2">
                       <h3 className="text-xl font-bold text-gray-900 group-hover:text-piramal-main-blue transition-colors tracking-tight">{item.title}</h3>
                       <span className="text-sm font-black text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 uppercase tracking-widest">{item.time}</span>
                    </div>
                    <p className="text-gray-500 text-sm mt-1">Presented by: <span className="font-semibold text-piramal-main-orange">{item.speaker}</span></p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pre-read Decks */}
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-white mb-2 flex justify-between items-center drop-shadow-sm">
              Pre-read Materials
              <button className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors tooltip" title="Download All"><Download className="w-5 h-5" /></button>
            </h2>
            
            <div className="flex flex-col gap-5">
              {meeting.documents.map((doc: any) => (
                <Link href={`/meeting/${meeting.id}/review/${doc.id}`} key={doc.id}>
                  <div className="bg-white p-6 rounded-[1.5rem] border border-gray-100 shadow-[0_12px_24px_-12px_rgba(0,0,0,0.04)] hover:border-piramal-main-orange/40 hover:shadow-[0_20px_40px_-15px_rgba(242,104,65,0.15)] transition-all duration-300 group flex flex-col gap-4 relative overflow-hidden -translate-y-0 group-hover:-translate-y-1">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-message opacity-0 group-hover:opacity-60 rounded-full blur-[30px] -translate-y-1/2 translate-x-1/2 transition-opacity pointer-events-none duration-500"></div>
                    
                    <div className="flex items-start justify-between relative z-10">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-sm font-black shadow-sm ${doc.type === 'pptx' ? 'bg-gradient-to-br from-orange-50 to-orange-100 text-orange-600 border border-orange-200' : 'bg-gradient-to-br from-red-50 to-red-100 text-red-600 border border-red-200'}`}>
                        {doc.type.toUpperCase()}
                      </div>
                      {doc.readStatus === 'read' ? (
                         <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100 tracking-wide">
                           <CheckCircle2 className="w-4 h-4" /> Reviewed
                         </span>
                      ) : (
                         <span className="flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-500/30 shadow-sm tracking-wide">
                           <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span> Action Required
                         </span>
                      )}
                    </div>
                    
                    <div className="relative z-10">
                      <h4 className="font-extrabold text-gray-900 line-clamp-2 group-hover:text-piramal-main-orange transition-colors text-lg leading-snug">{doc.title}</h4>
                      <p className="text-xs font-bold text-gray-400 mt-2 uppercase tracking-wider">{doc.pages} Pages • Updated 2 days ago</p>
                    </div>
                    
                    <div className="relative z-10 mt-3 pt-5 border-t border-gray-100 flex items-center justify-between text-sm font-black text-gray-500 group-hover:text-piramal-main-orange transition-colors">
                      OPEN DOCUMENT REVIEWER
                      <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-piramal-main-orange group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm">
                        <ChevronRight className="w-4 h-4 mr-0.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {meeting.status === "Completed" && meeting.hasTranscripts && (
              <AIAssistantWidget meetingTitle={meeting.title || "Board Meeting"} />
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}
