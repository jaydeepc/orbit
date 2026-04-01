"use client";

import { Search, Bell, Menu, Crown, FileText, CheckCircle2, Globe, Orbit } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MockUser } from '@/lib/mockData';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  if (pathname === '/login') return null;

  const navLinks = [
    { name: "Board Meetings", href: "/" },
    { name: "Document Repository", href: "/documents", icon: <FileText className="w-4 h-4" /> },
    { name: "Action Items", href: "/action-items", icon: <CheckCircle2 className="w-4 h-4" /> }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/50 bg-white/70 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.03)]">
      <div className="flex h-[72px] items-center px-6 lg:px-10 max-w-[1600px] mx-auto">
        <div className="flex items-center gap-2 mr-8">
          <Link href="/" className="shrink-0 flex items-center">
            <div className="flex items-center gap-4 group">
              {/* Piramal Logo */}
              <img src="/logos/original.svg" alt="Piramal Finance Logo" className="h-8 md:h-10 w-auto object-contain object-left pointer-events-none" />
              
              {/* Pipe Separator */}
              <div className="w-[1px] h-8 bg-gray-300"></div>
              
              {/* ORBIT Branding */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-piramal-main-blue to-blue-900 flex items-center justify-center shadow-md">
                  <Orbit className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col tracking-tight">
                  <span className="text-lg font-extrabold text-piramal-main-blue leading-none tracking-tighter">ORBIT</span>
                  <span className="text-[8px] font-bold text-gray-400 tracking-widest uppercase leading-none mt-0.5">Board Intelligence</span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group relative overflow-hidden
                  ${isActive ? 'text-piramal-main-blue bg-gray-100/60 shadow-inner' : 'text-gray-500 hover:text-piramal-main-orange hover:bg-orange-50/50'}
                `}
              >
                {isActive && (
                  <motion.div layoutId="nav-pill" className="absolute inset-0 bg-white shadow-sm border border-gray-200/50 rounded-xl -z-10" />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {link.icon && <span className={isActive ? "text-piramal-main-orange" : "text-gray-400 group-hover:text-piramal-main-orange transition-colors"}>{link.icon}</span>}
                  {link.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="ml-auto flex items-center space-x-3 md:space-x-5">
          <button className="hidden md:flex text-gray-400 hover:text-piramal-main-blue transition-colors p-2 hover:bg-gray-100 rounded-full">
            <Search className="h-5 w-5" />
          </button>
          
          <button className="relative text-gray-400 hover:text-piramal-main-blue transition-colors p-2 hover:bg-gray-100 rounded-full">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-piramal-main-orange border-2 border-white"></span>
          </button>

          <div className="h-8 w-px bg-gray-200 hidden md:block"></div>

          {/* User Profile & Role Switcher */}
          <div className="relative">
            <button 
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="flex items-center gap-3 p-1 pr-3 rounded-full hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all focus:outline-none"
            >
              <div className={`h-9 w-9 rounded-full ${MockUser.avatarBg} shadow-sm border-2 border-white flex items-center justify-center text-white text-sm font-bold tracking-tight shrink-0`}>
                {MockUser.initials}
              </div>
              <div className="hidden md:flex flex-col items-start leading-tight">
                <span className="text-sm font-bold text-gray-900">{MockUser.name}</span>
                <span className="text-[10px] font-semibold text-piramal-main-orange uppercase tracking-wider">{MockUser.role}</span>
              </div>
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {showRoleMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowRoleMenu(false)}></div>
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 z-50 origin-top-right overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-gray-100 mb-2 bg-gray-50/50 rounded-xl">
                      <p className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Signed in as</p>
                      <p className="text-sm font-bold text-gray-900">{MockUser.name}</p>
                    </div>

                    <Link href="/admin/events/new" onClick={() => setShowRoleMenu(false)}>
                      <div className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-piramal-main-orange font-medium rounded-xl transition-colors group">
                        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-piramal-main-orange group-hover:text-white transition-colors">
                          <Crown className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold">Company Secretary View</div>
                          <div className="text-xs text-gray-500 font-normal group-hover:text-orange-600/70">Create Agendas & Upload Decks</div>
                        </div>
                      </div>
                    </Link>

                    <div className="h-px bg-gray-100 my-2 mx-2"></div>
                    
                    <Link href="/login" onClick={() => setShowRoleMenu(false)}>
                      <button className="w-full text-left px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                        Sign Out
                      </button>
                    </Link>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <button className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
             <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
