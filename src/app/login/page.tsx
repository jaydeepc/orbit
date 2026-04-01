"use client";

import { Orbit, ArrowRight, ShieldCheck, UserCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (role: 'board' | 'admin') => {
    // In a real app, this would set auth tokens.
    // We just mock the routing here.
    if (role === 'admin') {
      router.push('/admin');
    } else {
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-[#FAFAFA] fixed inset-0 z-[100]">
      
      {/* Left Column - ORBIT Branding (Dark Space Theme) */}
      <div className="w-full md:w-1/2 bg-[#0B101E] relative overflow-hidden flex flex-col justify-between p-10 md:p-20 border-r border-white/10 m-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-brand opacity-10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500 opacity-10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay"></div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-2">
            
            {/* White-tinted Piramal Logo for dark background */}
            <img src="/logos/original.svg" alt="Piramal Finance Logo" className="h-10 md:h-12 w-auto object-contain object-left pointer-events-none brightness-0 invert" />
            
            <div className="hidden md:block w-px h-12 bg-white/20"></div>
            
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center shadow-lg border border-white/10 shadow-blue-500/20">
                <Orbit className="w-8 h-8 text-white" />
              </div>
              <span className="text-3xl font-extrabold text-white tracking-tighter">ORBIT</span>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="z-10 mt-auto md:mb-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight mb-8">
            The next generation of <span className="text-transparent bg-clip-text bg-gradient-brand">Board Intelligence.</span>
          </h1>
          <div className="space-y-4 text-lg md:text-xl font-medium text-gray-400">
            <p className="flex items-center gap-3"><span className="text-blue-400 font-bold w-6">O</span><span>Observations</span></p>
            <p className="flex items-center gap-3"><span className="text-piramal-main-orange font-bold w-6">R</span><span>Review</span></p>
            <p className="flex items-center gap-3"><span className="text-emerald-400 font-bold w-6">B</span><span>Board Insights</span></p>
            <p className="flex items-center gap-3"><span className="text-purple-400 font-bold w-6">I T</span><span>Tracking</span></p>
          </div>
        </motion.div>
      </div>

      {/* Right Column - Auth Flow */}
      <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-10 md:p-20 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white pointer-events-none"></div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-md relative z-10"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-[#2B4054] tracking-tight mb-3">Welcome Back</h2>
            <p className="text-gray-500 font-medium">Please authenticate to access your secure portal.</p>
          </div>

          <div className="space-y-4">
            {/* Board Member Login */}
            <button 
              onClick={() => handleLogin('board')}
              className="w-full group relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-6 text-left hover:border-piramal-main-orange transition-all shadow-sm hover:shadow-[0_8px_30px_rgba(242,104,65,0.12)] flex items-center gap-5 focus:outline-none focus:ring-4 focus:ring-orange-50"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center border border-orange-200 group-hover:scale-110 transition-transform">
                <UserCircle2 className="w-7 h-7 text-piramal-main-orange" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-piramal-main-orange transition-colors">Sign In as Board Member</h3>
                <p className="text-sm text-gray-500 font-medium mt-0.5">Access agendas, decks, and AI insights.</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-piramal-main-orange">
                <ArrowRight className="w-5 h-5" />
              </div>
            </button>

            {/* Secretary Login */}
            <button 
              onClick={() => handleLogin('admin')}
              className="w-full group relative overflow-hidden rounded-2xl bg-white border border-gray-200 p-6 text-left hover:border-piramal-main-blue transition-all shadow-sm hover:shadow-[0_8px_30px_rgba(43,64,84,0.12)] flex items-center gap-5 focus:outline-none focus:ring-4 focus:ring-blue-50"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center border border-blue-200 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-7 h-7 text-piramal-main-blue" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-piramal-main-blue transition-colors">Sign In as Secretary</h3>
                <p className="text-sm text-gray-500 font-medium mt-0.5">Manage events, transcripts & compliance.</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-piramal-main-blue">
                <ArrowRight className="w-5 h-5" />
              </div>
            </button>
          </div>

          <div className="mt-12 text-center">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Secure Enterprise Portal
            </p>
          </div>
        </motion.div>
      </div>

    </div>
  );
}
