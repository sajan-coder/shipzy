"use client";

import React from "react";
import { 
  TrendingUp, 
  ArrowUp, 
  ArrowDown, 
  LineChart, 
  Layers, 
  ChevronRight,
  TrendingDown,
  Globe,
  Ship
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TrendItem = ({ corridor, item, rate, diff, status }: any) => (
  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-all animate-in fade-in duration-500">
    <div className="flex justify-between items-start mb-4">
      <div className="flex items-center gap-3">
         <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
            <Globe className="w-5 h-5 text-slate-400" />
         </div>
         <div>
            <h3 className="font-bold text-slate-800 text-sm">{corridor}</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{item}</p>
         </div>
      </div>
      <div className={cn(
        "flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full border uppercase tracking-tighter",
        status === "High" ? "bg-error/10 text-error border-error/20" : "bg-warning/10 text-warning border-warning/20"
      )}>
        {status} Risk
      </div>
    </div>

    <div className="flex items-end justify-between">
       <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hold Rate</p>
          <div className="flex items-center gap-2">
             <span className="text-3xl font-bold text-slate-900 tracking-tighter">{rate}%</span>
             <div className={cn(
               "flex items-center gap-0.5 text-xs font-bold",
               diff > 0 ? "text-error" : "text-success"
             )}>
                {diff > 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                {Math.abs(diff)}%
             </div>
          </div>
       </div>
       <div className="h-12 w-24">
          {/* Simple Chart Visualization placeholder */}
          <div className="flex items-end gap-1 h-full">
             <div className="w-2 bg-slate-100 rounded-t h-[40%]"></div>
             <div className="w-2 bg-slate-100 rounded-t h-[60%]"></div>
             <div className="w-2 bg-slate-100 rounded-t h-[30%]"></div>
             <div className={cn("w-2 rounded-t h-[100%]", diff > 0 ? "bg-error/40" : "bg-success/40")}></div>
          </div>
       </div>
    </div>
    <div className="mt-6 pt-4 border-t border-slate-50">
       <button className="w-full py-2 flex items-center justify-center gap-2 text-xs font-bold text-primary group transition-all">
          <span>View Detailed Analytics</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
       </button>
    </div>
  </div>
);

const TrendsPage = () => {
  const trends = [
    { corridor: "India → Australia", item: "Timber (HS 4403)", rate: 32, diff: 12, status: "High" },
    { corridor: "China → UAE", item: "Electronics (HS 8517)", rate: 18, diff: 5, status: "Medium" },
    { corridor: "USA → UK", item: "Machinery (HS 8471)", rate: 12, diff: -2, status: "Low" },
    { corridor: "Brazil → China", item: "Soya Beans (HS 1201)", rate: 45, diff: 21, status: "High" },
    { corridor: "Germany → India", item: "Automotive (HS 8708)", rate: 8, diff: -1, status: "Low" },
    { corridor: "Vietnam → USA", item: "Textiles (HS 6204)", rate: 22, diff: 8, status: "Medium" },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-in fade-in duration-700 slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Trends & Market Intelligence</h1>
          <p className="text-slate-500 text-sm">Predictive insights into global hold rates and customs delays.</p>
        </div>
        <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold shadow-sm hover:bg-slate-50 transition">
              <LineChart className="w-4 h-4 text-primary" />
              <span>Full Analytics Forecast</span>
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trends.map((trend, idx) => (
          <TrendItem key={idx} {...trend} />
        ))}
      </div>

      <section className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
         <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4">
               <h2 className="text-2xl font-bold tracking-tight">AI-Powered Risk Forecasting</h2>
               <p className="text-slate-400 text-sm max-w-lg leading-relaxed font-medium">
                  We use <span className="text-white font-bold">Firecrawl</span> to monitor global customs news and <span className="text-white font-bold">Azure OpenAI</span> to predict spikes in inspections before they affect your shipments.
               </p>
               <div className="flex items-center gap-6 pt-2">
                  <div className="flex flex-col">
                     <span className="text-2xl font-bold">94%</span>
                     <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Accuracy</span>
                  </div>
                  <div className="flex flex-col">
                     <span className="text-2xl font-bold">1.2M</span>
                     <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Data Points</span>
                  </div>
                  <div className="flex flex-col">
                     <span className="text-2xl font-bold">&lt; 3s</span>
                     <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Detection Time</span>
                  </div>
               </div>
            </div>
            <button className="flex-shrink-0 px-8 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg hover:shadow-primary/40 hover:scale-105 active:scale-95 transition-all text-sm uppercase tracking-widest">
               Sync Live Intelligence
            </button>
         </div>
      </section>
    </div>
  );
};

export default TrendsPage;
