"use client";

import React, { useState, useEffect } from "react";
import { 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  ChevronRight, 
  ExternalLink,
  Search,
  Filter,
  ArrowUpRight,
  Info,
  RefreshCcw
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const AlertCard = ({ title, corridor, category, increase, risk, cause, type }: any) => (
  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all hover:shadow-md border-l-4 border-l-error animate-in fade-in duration-500">
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className={cn(
            "p-2.5 rounded-xl",
            type === "Biosecurity" ? "bg-error/10 text-error" : "bg-warning/10 text-warning"
          )}>
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 uppercase tracking-tight text-xs">{title}</h3>
            <p className="text-lg font-bold text-slate-900 leading-tight">{corridor}</p>
          </div>
        </div>
        <div className={cn(
          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border",
          risk === "High" ? "bg-error text-white border-error shadow-sm" : "bg-warning/10 text-warning border-warning/20"
        )}>
          {risk} Risk
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
         <div className="bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 text-xs flex flex-col items-start min-w-[120px]">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Category</span>
            <span className="font-bold text-slate-700">{category}</span>
         </div>
         <div className="bg-error/5 px-3 py-1.5 rounded-lg border border-error/10 text-xs flex flex-col items-start min-w-[120px]">
            <span className="text-[10px] font-bold text-error/60 uppercase tracking-tighter">Impact</span>
            <div className="flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5 text-error" />
              <span className="font-bold text-error">+{increase}% hold rate</span>
            </div>
         </div>
         <div className="bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 text-xs flex flex-col items-start flex-grow">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Primary Cause</span>
            <span className="font-semibold text-slate-600 truncate">{cause}</span>
         </div>
      </div>

      <div className="bg-slate-50/50 p-3 rounded-xl border border-dashed border-slate-200 flex items-start gap-3">
         <Info className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
         <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Next person shipping <span className="text-slate-900 font-bold">{category}</span> on this corridor will be notified via Telegram to expect delays and check secondary regulatory papers.
         </p>
      </div>
    </div>
    <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
       <button className="flex items-center gap-1.5 text-xs font-bold text-primary hover:bg-white px-3 py-2 rounded-lg transition-all border border-transparent hover:border-slate-200 shadow-sm-hover">
          <ExternalLink className="w-3.5 h-3.5" />
          <span>View Shipments</span>
       </button>
       <button className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:bg-success hover:text-white px-4 py-2 rounded-lg transition-all border border-slate-200 hover:border-success shadow-sm">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Acknowledge</span>
       </button>
    </div>
  </div>
);

const AlertsPage = () => {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAlerts = async () => {
    setLoading(true);
    const { data } = await supabase.from('alerts').select('*').order('id', { ascending: false });
    if (data) {
      setAlerts(data.map(a => ({
        title: a.title,
        corridor: a.corridor,
        category: a.hs_code,
        increase: a.risk_level === 'High' ? 23 : 12,
        risk: a.risk_level,
        cause: a.cause,
        type: a.type
      })));
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in duration-700 slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Intelligence Alerts</h1>
          <p className="text-slate-500 text-sm">System-detected trends and community warnings for your corridors.</p>
        </div>
        <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 p-1 bg-white shadow-sm">
               <button className="px-4 py-1.5 rounded-md bg-slate-100 text-xs font-bold text-slate-800 transition">Active</button>
               <button className="px-4 py-1.5 rounded-md text-xs font-bold text-slate-400 hover:text-slate-600 transition">Archived</button>
            </div>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
         <button className="px-4 py-2 bg-primary text-white rounded-full text-xs font-bold shadow-sm">All Alerts</button>
         <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-full text-xs font-bold hover:bg-slate-50 transition">High Severity</button>
         <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-full text-xs font-bold hover:bg-slate-50 transition">Biosecurity</button>
         <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-full text-xs font-bold hover:bg-slate-50 transition">Regulatory</button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {loading ? (
          <div className="py-20 flex flex-col items-center gap-4 bg-white rounded-3xl border border-slate-100 shadow-sm">
             <RefreshCcw className="w-10 h-10 text-primary animate-spin" />
             <p className="text-sm font-bold text-slate-400 uppercase tracking-widest text-center">Identifying Global Risks...</p>
          </div>
        ) : alerts.length > 0 ? (
          alerts.map((alert, idx) => (
            <AlertCard key={idx} {...alert} />
          ))
        ) : (
          <div className="p-12 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
             <div className="mx-auto w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100 shadow-sm">
                <AlertTriangle className="w-6 h-6 text-slate-300" />
             </div>
             <h3 className="text-lg font-bold text-slate-800">No more active alerts</h3>
             <p className="text-slate-500 text-sm max-w-md mx-auto mt-2">
                The system is continuously monitoring global data and Firecrawl feeds. New alerts will appear here in real-time.
             </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertsPage;
