"use client";

import { useState } from "react";
import { MockAllDocuments } from "@/lib/mockData";
import { Search, Filter, Download, ChevronRight, LayoutGrid, List } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DocumentRepository() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(MockAllDocuments.map(d => d.category)))];

  const filteredDocs = filter === "All" ? MockAllDocuments : MockAllDocuments.filter(d => d.category === filter);

  const containerVars = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVars = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

  return (
    <div className="flex-1 w-full bg-[#FCFCFD]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200/60 pt-12 pb-8 px-6 md:px-10 lg:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-gradient-message opacity-30 rounded-full blur-[80px] -translate-y-1/2 pointer-events-none"></div>
        <div className="max-w-[1400px] mx-auto relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-piramal-main-blue mb-2 tracking-tight">Document Repository</h1>
            <p className="text-gray-500 text-lg">Central hub for all board meeting pre-reads, minutes, and reports.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
               <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
               <input type="text" placeholder="Search documents..." className="pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-piramal-main-orange/20 outline-none transition-all w-64 text-sm" />
            </div>
            <button className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors text-gray-600 flex items-center justify-center">
               <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-12 py-8">
        {/* Categories */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 custom-scrollbar mb-6">
          {categories.map(cat => (
             <button 
               key={cat}
               onClick={() => setFilter(cat)}
               className={`px-5 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${filter === cat ? 'bg-piramal-main-blue text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:border-piramal-main-orange/50 hover:text-piramal-main-orange'}`}
             >
               {cat}
             </button>
          ))}
          <div className="ml-auto flex items-center gap-2 border border-gray-200 rounded-lg p-1 bg-white">
            <button className="p-1.5 bg-gray-100 text-gray-800 rounded shadow-sm"><LayoutGrid className="w-4 h-4" /></button>
            <button className="p-1.5 text-gray-400 hover:text-gray-800 rounded"><List className="w-4 h-4" /></button>
          </div>
        </div>

        {/* Grid */}
        <motion.div variants={containerVars} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {filteredDocs.map(doc => (
            <motion.div variants={itemVars} key={doc.id} className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col group hover:shadow-[0_12px_40px_-10px_rgba(0,0,0,0.08)] hover:border-piramal-main-blue/20 transition-all relative overflow-hidden h-full">
               
               <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button className="p-2 bg-gray-50 text-gray-600 hover:bg-piramal-main-orange hover:text-white rounded-full transition-colors">
                   <Download className="w-4 h-4" />
                 </button>
               </div>

               <div className="flex items-center gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-sm font-black shadow-sm ${doc.type === 'pptx' ? 'bg-orange-50 text-orange-600 border border-orange-100 ring-2 ring-white' : 'bg-red-50 text-red-600 border border-red-100 ring-2 ring-white'}`}>
                    {doc.type.toUpperCase()}
                  </div>
                  <div className="text-xs font-semibold px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 tracking-wide uppercase">
                    {doc.category}
                  </div>
               </div>

               <h3 className="font-bold text-lg text-gray-900 mb-1 leading-tight group-hover:text-piramal-main-orange transition-colors line-clamp-2">{doc.title}</h3>
               <p className="text-sm text-gray-500 mb-6 flex-1">{doc.meetingTitle}</p>

               <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100/80">
                 <span className="text-xs font-medium text-gray-400 bg-gray-50 px-2 py-1 rounded">{doc.pages} Pages</span>
                 
                 <Link href={`/meeting/${doc.meetingId}/review/${doc.id}`} passHref>
                   <button className="text-sm font-semibold text-piramal-secondary-blue group-hover:text-piramal-main-blue flex items-center gap-1">
                     Review <ChevronRight className="w-4 h-4" />
                   </button>
                 </Link>
               </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
