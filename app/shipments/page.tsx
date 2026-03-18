"use client";

import React, { useState, useEffect } from "react";
import { 
  Search, 
  Filter, 
  Download, 
  ChevronDown, 
  MoreVertical,
  Calendar,
  Truck,
  Globe,
  RefreshCcw
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const statusColorMap = {
  "Delivered": "bg-success/10 text-success border-success/20",
  "In Transit": "bg-warning/10 text-warning border-warning/20",
  "At Customs": "bg-primary/10 text-primary border-primary/20",
  "Held": "bg-error/10 text-error border-error/20",
  "Cancelled": "bg-slate-100 text-slate-500 border-slate-200",
} as any;

const ShipmentsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [shipments, setShipments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchShipments = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('shipments')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) {
      setShipments(data);
    } else if (error) {
      console.error('Fetch error:', error);
      // Fallback to mockup if DB is empty for demo
      setShipments([
        { id: "SHP-1205", total_value: "$12,450", status: "Held", customer_name: "Global Tech Solutions", created_at: "Mar 15, 2026", carrier: "Maersk", corridor: "India → Australia" },
        { id: "SHP-1206", total_value: "$4,200", status: "Delivered", customer_name: "Apex Industries", created_at: "Mar 14, 2026", carrier: "FedEx", corridor: "China → UAE" },
      ]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchShipments();

    // Setup real-time subscription
    const channel = supabase
      .channel('shipments-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'shipments' }, () => {
        fetchShipments();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-700 slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Shipments</h1>
          <p className="text-slate-500 text-sm">Monitor and manage all active and historical shipments.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-sm">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-sm hover:bg-primary-dark transition shadow-sm">
            Create Shipment
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by ID, Customer, HS Code..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
           <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg whitespace-nowrap cursor-pointer hover:bg-slate-100 transition">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs font-bold text-slate-600">Last 30 Days</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
           </div>
           <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg whitespace-nowrap cursor-pointer hover:bg-slate-100 transition">
              <Truck className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs font-bold text-slate-600">All Carriers</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
           </div>
           <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg whitespace-nowrap cursor-pointer hover:bg-slate-100 transition">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs font-bold text-slate-600">All Corridors</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
           </div>
           <button className="flex items-center gap-1.5 px-3 py-1.5 border border-dashed border-slate-300 rounded-lg whitespace-nowrap text-xs font-bold text-slate-500 hover:border-primary/40 hover:text-primary transition">
              <Filter className="w-3.5 h-3.5" />
              <span>More Filters</span>
           </button>
        </div>
      </div>

      {/* Shipments Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-auto">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-bold tracking-widest border-b border-slate-100">
                <th className="px-6 py-4">Shipment ID</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Value</th>
                <th className="px-6 py-4">Channel</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                   <td colSpan={7} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-2">
                         <RefreshCcw className="w-8 h-8 text-primary animate-spin" />
                         <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Loading Shipments...</span>
                      </div>
                   </td>
                </tr>
              ) : shipments.length > 0 ? (
                shipments.map((shipment) => (
                  <tr key={shipment.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800 text-sm group-hover:text-primary transition-colors cursor-pointer">{shipment.id}</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{shipment.corridor}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className={cn(
                        "text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-tight",
                        statusColorMap[shipment.status]
                      )}>
                        {shipment.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="text-sm font-semibold text-slate-600">{shipment.customer_name}</span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="text-sm font-bold text-slate-800">{shipment.total_value}</span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                         <div className="w-6 h-6 bg-slate-100 rounded flex items-center justify-center text-[10px] font-bold text-slate-500 uppercase">
                            {shipment.carrier?.substring(0, 1)}
                         </div>
                         <span className="text-xs font-semibold text-slate-500">{shipment.carrier}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-500 font-medium">
                      {new Date(shipment.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-right">
                      <button className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                   <td colSpan={7} className="px-6 py-12 text-center text-slate-400 text-sm font-medium italic">
                      No shipments found in database. Create one or run the simulation script.
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
           <span className="text-xs font-bold text-slate-400 uppercase tracking-tight">Showing 7 of 1248 Shipments</span>
           <div className="flex items-center gap-1">
             <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold bg-white text-slate-400 hover:text-slate-600 disabled:opacity-50">Prev</button>
             <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold bg-primary text-white">1</button>
             <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold bg-white text-slate-600 hover:border-primary/30">2</button>
             <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold bg-white text-slate-600 hover:border-primary/30">Next</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ShipmentsPage;
