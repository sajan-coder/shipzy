"use client";

import React from "react";
import { Search, Bell, User, PlusCircle, HelpCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Topbar = () => {
  const pathname = usePathname();
  
  const getPathTitle = (path: string) => {
    const parts = path.split("/").filter(Boolean);
    if (parts.length === 0) return "Dashboard";
    return parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
  };

  return (
    <header className="sticky top-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 flex items-center justify-between z-10 transition-all">
      <div className="flex items-center gap-6 flex-grow">
        <h1 className="text-xl font-bold text-slate-800 hidden md:block">
          {getPathTitle(pathname)}
        </h1>
        
        {/* Global Search */}
        <div className="relative flex-grow max-w-lg">
          <label htmlFor="search" className="sr-only">Search</label>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            id="search"
            type="search"
            className="block w-full h-10 pl-10 pr-3 py-2 border border-slate-200 bg-slate-50 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent rounded-lg transition-all"
            placeholder="Search shipments, HS codes, corridors..."
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-6">
        <button className="flex items-center justify-center p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-error rounded-full border-2 border-white shadow-sm ring-white ring-2"></span>
        </button>
        
        <button className="flex items-center justify-center p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors">
          <HelpCircle className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
          <div className="flex flex-col items-end hidden sm:flex">
            <span className="text-sm font-semibold text-slate-800">John Doe</span>
            <span className="text-xs text-slate-500">Logistics Manager</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center text-primary-dark font-bold text-sm border-2 border-white shadow-sm ring-slate-100 ring-2">
            JD
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
