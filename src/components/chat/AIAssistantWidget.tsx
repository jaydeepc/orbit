"use client";

import { useState } from "react";
import TranscriptChat from "./TranscriptChat";
import { Sparkles, MessageCircle } from "lucide-react";

interface AIAssistantWidgetProps {
  meetingTitle: string;
}

export default function AIAssistantWidget({ meetingTitle }: AIAssistantWidgetProps) {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      {/* AI Assistant Hook */}
      <div className="mt-8 bg-gradient-to-br from-indigo-50 to-blue-50 border border-blue-100 rounded-[2rem] p-8 shadow-inner relative overflow-hidden group hover:shadow-md transition-shadow">
         <div className="absolute top-0 right-0 w-32 h-32 bg-piramal-main-blue/5 rounded-full blur-[30px] -translate-y-1/2 translate-x-1/2"></div>
         <div className="flex items-start gap-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-gradient-brand flex items-center justify-center text-white shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">AI Meeting Intelligence</h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Instant answers from verified audio and video transcripts of this meeting. Discover action items, decisions, and summaries via natural language.
              </p>
              <button 
                onClick={() => setChatOpen(true)}
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-piramal-main-blue font-bold px-6 py-3 rounded-xl shadow-sm border border-gray-200 transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4" /> Open Transcript Assistant
              </button>
            </div>
         </div>
      </div>

      <TranscriptChat isOpen={chatOpen} onClose={() => setChatOpen(false)} meetingTitle={meetingTitle} />
    </>
  );
}
