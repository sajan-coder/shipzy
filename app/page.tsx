"use client";

import React, { useState, useEffect } from "react";
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Package, 
  AlertOctagon, 
  Clock, 
  Activity, 
  MapPin, 
  ChevronRight,
  Filter,
  Download,
  RefreshCcw
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const KPICard = ({ title, value, trend, trendValue, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md h-full">
    <div className="flex items-start justify-between mb-4">
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-xs font-bold py-1 px-2 rounded-lg",
        trend === "up" ? "bg-success/10 text-success" : "bg-error/10 text-error"
      )}>
        {trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {trendValue}
      </div>
    </div>
    <div className="space-y-1">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
    </div>
  </div>
);

const TrendCard = ({ corridor, category, increase, risk }: any) => (
  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
    <div className="flex justify-between items-start mb-3">
      <div className="space-y-1">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Corridor</p>
        <p className="text-sm font-bold text-slate-800">{corridor}</p>
      </div>
      <div className={cn(
        "text-[10px] font-bold px-2 py-1 rounded-full border uppercase tracking-tighter",
        risk === "High" ? "bg-error/10 text-error border-error/20" : 
        risk === "Medium" ? "bg-warning/10 text-warning border-warning/20" : 
        "bg-success/10 text-success border-success/20"
      )}>
        {risk} Risk
      </div>
    </div>
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="text-slate-500">{category}</span>
        <span className="font-bold text-error">+{increase}% hold rate</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-1.5">
        <div className="bg-error h-1.5 rounded-full" style={{ width: `${increase}%` }}></div>
      </div>
    </div>
  </div>
);

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, holds: 0, trends: 0, delay: "3.2 Days" });
  const [trends, setTrends] = useState<any[]>([]);
  const [affectedShipments, setAffectedShipments] = useState<any[]>([]);

  const fetchDashboardData = async () => {
    setLoading(true);
    
    // 1. Fetch Stats
    const { count: totalCount } = await supabase.from('shipments').select('*', { count: 'exact', head: true });
    const { count: holdsCount } = await supabase.from('shipments').select('*', { count: 'exact', head: true }).eq('status', 'Held');
    const { count: alertsCount } = await supabase.from('alerts').select('*', { count: 'exact', head: true }).eq('status', 'active');
    
    setStats(s => ({ ...s, total: totalCount || 0, holds: holdsCount || 0, trends: alertsCount || 0 }));

    // 2. Fetch Trends
    const { data: alertData } = await supabase.from('alerts').select('*').limit(3);
    if (alertData) setTrends(alertData.map(a => ({ 
      corridor: a.corridor, 
      category: a.hs_code, 
      increase: a.risk_level === 'High' ? 23 : 12, 
      risk: a.risk_level 
    })));

    // 3. Fetch Affected Shipments
    const { data: shipData } = await supabase.from('shipments').select('*').in('status', ['Held', 'At Customs']).limit(5);
    if (shipData) setAffectedShipments(shipData);

    setLoading(false);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const kpis = [
    { title: "Total Shipments", value: stats.total.toString(), trend: "up", trendValue: "+12%", icon: Package, color: "bg-primary" },
    { title: "Active Holds", value: stats.holds.toString(), trend: "up", trendValue: "+5%", icon: AlertOctagon, color: "bg-error" },
    { title: "Trend Alerts", value: stats.trends.toString(), trend: "up", trendValue: "+2", icon: Activity, color: "bg-warning" },
    { title: "Avg Delay Time", value: stats.delay, trend: "down", trendValue: "-15%", icon: Clock, color: "bg-success" },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-in fade-in duration-700 slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Logistics Intelligence Overview</h1>
          <p className="text-slate-500">Real-time monitoring of your global supply chain risks.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <KPICard key={idx} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Trends & Map */}
        <div className="lg:col-span-2 space-y-8">
          {/* Active Trends */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">Active Risk Trends</h2>
              <button className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                View all trends <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {trends.map((trend, idx) => (
                <TrendCard key={idx} {...trend} />
              ))}
            </div>
          </section>

          {/* Mini Map Representation */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-1.5 h-64 overflow-hidden relative group">
            <div className="absolute inset-0 bg-slate-100 flex items-center justify-center">
               <div className="text-slate-400 font-medium flex flex-col items-center gap-2">
                 <MapPin className="w-8 h-8 text-primary/40 group-hover:scale-110 transition-transform" />
                 <span>High Density Risk Regions Map</span>
                 <p className="text-xs">JNPT, Mumbai • Jebel Ali, Dubai • Sydney Port</p>
               </div>
            </div>
            {/* Visual Markers Simulation */}
            <div className="absolute top-20 left-1/4 w-3 h-3 bg-error rounded-full animate-ping"></div>
            <div className="absolute top-20 left-1/4 w-3 h-3 bg-error rounded-full"></div>
            <div className="absolute top-32 left-1/2 w-3 h-3 bg-warning rounded-full animate-pulse"></div>
            <div className="absolute bottom-16 right-1/3 w-3 h-3 bg-error rounded-full"></div>
            
            <div className="absolute bottom-4 left-4 p-2 bg-white/90 backdrop-blur rounded-lg border border-slate-200 text-[10px] font-bold shadow-sm">
               Affected Regions: 12
            </div>
          </section>
        </div>

        {/* Right Column: Affected Shipments Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800">Affected Shipments</h2>
            <button className="text-xs font-bold bg-slate-50 py-1 px-3 rounded-full hover:bg-slate-100 border border-slate-200 uppercase tracking-tighter">Live</button>
          </div>
          <div className="flex-grow overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-bold tracking-widest border-b border-slate-100">
                  <th className="px-6 py-3">Shipment</th>
                  <th className="px-6 py-3">Hold Type</th>
                  <th className="px-6 py-3">Updates</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {affectedShipments.map((shipment, idx) => (
                  <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-700 text-sm group-hover:text-primary transition-colors cursor-pointer">{shipment.id}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-medium">{shipment.location}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full border tracking-tight uppercase",
                        shipment.type === "Biosecurity" ? "bg-error/5 text-error border-error/10" : 
                        shipment.type === "Regulatory" ? "bg-warning/5 text-warning border-warning/10" : 
                        "bg-slate-100 text-slate-600 border-slate-200"
                      )}>
                        {shipment.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-slate-500">
                      {shipment.lastUpdate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-slate-100 bg-slate-50/50">
             <button className="w-full py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:text-primary hover:border-primary/30 transition-all shadow-sm">
                View All Shipments
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
