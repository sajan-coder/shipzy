"use client";

import React from "react";
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  AlertCircle, 
  MoreVertical, 
  ExternalLink,
  ShieldCheck,
  Ship,
  CheckCircle2,
  Calendar,
  Layers,
  Info
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TimelineNode = ({ status, time, location, notes, active, completed, held }: any) => (
  <div className="relative pl-8 pb-8 last:pb-0">
    {/* Line */}
    <div className={cn(
        "absolute left-[11px] top-6 w-[2px] h-[calc(100%-24px)]",
        completed ? "bg-success" : (held ? "bg-error" : "bg-slate-200")
      )}></div>
    
    {/* Node */}
    <div className={cn(
        "absolute left-0 top-1 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center z-10 shadow-sm",
        completed ? "bg-success" : (held ? "bg-error animate-pulse" : "bg-slate-300"),
        active && !held && "ring-4 ring-primary/20 bg-primary"
      )}>
      {completed ? <CheckCircle2 className="w-3.5 h-3.5 text-white" /> : 
       held ? <AlertCircle className="w-3.5 h-3.5 text-white" /> : 
       <div className="w-2 h-2 rounded-full bg-white opacity-40"></div>}
    </div>

    <div>
      <div className="flex items-center gap-2 mb-1">
         <span className={cn(
             "text-sm font-bold",
             held ? "text-error" : (active ? "text-primary" : "text-slate-800")
           )}>
           {status}
         </span>
         <span className="text-[10px] font-bold text-slate-400 border border-slate-200 px-1.5 py-0.5 rounded uppercase">{time}</span>
      </div>
      <p className="text-xs text-slate-500 font-medium mb-1 flex items-center gap-1">
         <MapPin className="w-3 h-3" /> {location}
      </p>
      {notes && <p className="text-xs text-slate-400 leading-relaxed italic border-l-2 border-slate-100 pl-3">{notes}</p>}
    </div>
  </div>
);

const ShipmentDetailPage = () => {
  const { id } = useParams();

  const timeline = [
    { status: "Order Placed", time: "Mar 10, 10:20 AM", location: "Global Tech HQ, Mumbai", completed: true },
    { status: "Preparing", time: "Mar 11, 09:15 AM", location: "JNPT Warehouse, Mumbai", completed: true },
    { status: "Shipped", time: "Mar 12, 02:30 PM", location: "Departure Terminal, JNPT", completed: true },
    { status: "At Customs", time: "Mar 15, 08:45 AM", location: "Sydney Port, NSW", completed: true },
    { status: "Held", time: "Mar 15, 03:20 PM", location: "Biosecurity Inspection Bay", notes: "Awaiting secondary clearance. Increased biosecurity inspections reported for timber products (HS 4403).", held: true, active: true },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-700 zoom-in-95">
      <Link href="/shipments" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary transition-colors mb-2">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Shipments</span>
      </Link>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Panel: Details & Timeline */}
        <div className="lg:w-7/12 space-y-8">
           <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
              <div className="flex justify-between items-start">
                 <div className="space-y-1">
                    <div className="flex items-center gap-3">
                       <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{id || "SHP-1205"}</h1>
                       <span className="px-2.5 py-1 rounded-full bg-error/10 text-error border border-error/20 text-[10px] font-bold uppercase tracking-widest">Held</span>
                    </div>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Biosecurity Hold • Corridor: INDIA → AUSTRALIA</p>
                 </div>
                 <div className="flex gap-2">
                    <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition shadow-sm"><Layers className="w-4 h-4 text-slate-400" /></button>
                    <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition shadow-sm"><MoreVertical className="w-4 h-4 text-slate-400" /></button>
                 </div>
              </div>

              {/* High Volume Delay Warning */}
              <div className="bg-error/5 border border-error/20 rounded-xl p-4 flex gap-4 items-start shadow-sm shadow-error/5">
                 <div className="p-2 bg-error rounded-lg flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-white" />
                 </div>
                 <div className="space-y-1">
                    <h3 className="text-sm font-bold text-error">High volume delay expected</h3>
                    <p className="text-xs text-error/80 leading-relaxed font-medium">
                       Reason: Biosecurity inspection increase. Global community data indicates a 23% spike in hold rates for timber products on this corridor.
                    </p>
                 </div>
              </div>

              {/* Route Card */}
              <div className="border border-slate-100 rounded-2xl p-6 bg-slate-50/50">
                 <div className="flex items-center justify-between mb-6">
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Origin</p>
                       <p className="text-base font-bold text-slate-800">Mumbai, India</p>
                    </div>
                    <div className="flex-grow mx-8 relative flex items-center justify-center">
                       <div className="w-full h-0.5 bg-slate-200 dashed border-slate-300"></div>
                       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          <div className="bg-white p-2 rounded-full border border-slate-200 shadow-sm transition-transform hover:scale-110">
                             <Ship className="w-5 h-5 text-primary" />
                          </div>
                       </div>
                    </div>
                    <div className="space-y-1 text-right">
                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Destination</p>
                       <p className="text-base font-bold text-slate-800">Sydney, Australia</p>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                       <span>Progress</span>
                       <span>85% Completed</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden shadow-inner">
                       <div className="bg-primary h-2 rounded-full transition-all duration-1000" style={{ width: '85%' }}></div>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 rounded-xl border border-slate-100 flex flex-col items-start gap-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Carrier</span>
                    <div className="flex items-center gap-2">
                       <div className="w-5 h-5 bg-slate-200 rounded-sm"></div>
                       <span className="text-sm font-bold text-slate-700">Maersk Line</span>
                    </div>
                 </div>
                 <div className="p-4 rounded-xl border border-slate-100 flex flex-col items-start gap-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Est. Arrival</span>
                    <div className="flex items-center gap-2">
                       <Calendar className="w-4 h-4 text-slate-400" />
                       <span className="text-sm font-bold text-slate-700">Mar 22, 2026 (Delayed)</span>
                    </div>
                 </div>
              </div>
           </section>

           {/* Timeline Section */}
           <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 overflow-hidden">
              <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                 <Clock className="w-5 h-5 text-primary" /> Shipment Journey
              </h2>
              <div className="ml-2">
                 {timeline.map((node, idx) => (
                   <TimelineNode key={idx} {...node} />
                 ))}
              </div>
           </section>
        </div>

        {/* Right Panel: Map & Quick Actions */}
        <div className="lg:w-5/12 space-y-6">
           {/* Detailed Map Placeholder */}
           <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-96 relative group cursor-crosshair">
              <div className="absolute inset-0 bg-slate-100 flex items-center justify-center opacity-80">
                 <div className="flex flex-col items-center gap-3 text-slate-400">
                    <MapPin className="w-10 h-10 animate-bounce text-primary" />
                    <span className="font-bold uppercase tracking-widest text-[10px]">Real-time Satellite Tracking</span>
                 </div>
              </div>
              
              {/* Fake route line */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                 <path d="M100 300 Q200 150 400 200" fill="none" stroke="#7C3AED" strokeWidth="2" strokeDasharray="6 3" opacity="0.4" />
              </svg>

              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-lg border border-slate-200 p-2 shadow-sm text-[10px] font-bold text-slate-600 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-success"></div> Live Signal
              </div>

              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur rounded-xl border border-slate-200 p-4 shadow-xl translate-y-20 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex justify-between items-center mb-1">
                     <span className="text-[10px] font-bold text-slate-400 uppercase">Current Location</span>
                     <span className="text-[10px] font-bold text-primary">SCANNING...</span>
                  </div>
                  <p className="text-sm font-bold text-slate-800">Sydney Central Port, Container Terminal 4</p>
              </div>
           </section>

           <section className="bg-slate-900 rounded-2xl p-6 text-white space-y-4 shadow-xl">
              <div className="flex items-center gap-3 mb-2">
                 <div className="p-2 bg-primary/20 rounded-lg">
                    <Info className="w-5 h-5 text-primary-light" />
                 </div>
                 <h2 className="text-lg font-bold">Action Center</h2>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                 Shipment is currently under biosecurity inspection. You can request expedited clearance or notify your customer.
              </p>
              <div className="space-y-2 pt-2">
                 <button className="w-full py-3 bg-primary text-white rounded-xl text-sm font-bold shadow-lg hover:shadow-primary/20 hover:bg-primary-dark transition-all flex items-center justify-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Request Priority Scan
                 </button>
                 <button className="w-full py-3 bg-white/10 text-white rounded-xl text-sm font-bold border border-white/10 hover:bg-white/20 transition-all">
                    Notify Customer (Global Tech)
                 </button>
              </div>
           </section>

           <div className="p-6 bg-success/5 border border-success/20 rounded-2xl flex items-center gap-4">
              <ShieldCheck className="w-8 h-8 text-success" />
              <div>
                 <h3 className="text-sm font-bold text-success">Insurance Covered</h3>
                 <p className="text-[10px] text-success/70 font-medium">Delay-related costs are covered under policy #LOG-1205.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ShipmentDetailPage;
