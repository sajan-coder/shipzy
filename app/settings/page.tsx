"use client";

import React from "react";
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Key, 
  Database, 
  ChevronRight,
  Monitor,
  Smartphone,
  Check
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const SettingsItem = ({ icon: Icon, title, description, badge }: any) => (
  <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition cursor-pointer group border border-transparent hover:border-slate-200">
    <div className="flex items-center gap-4">
       <div className="p-2.5 bg-slate-100 rounded-lg text-slate-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
          <Icon className="w-5 h-5" />
       </div>
       <div>
          <h3 className="text-sm font-bold text-slate-800">{title}</h3>
          <p className="text-xs text-slate-500">{description}</p>
       </div>
    </div>
    <div className="flex items-center gap-3">
       {badge && <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-[10px] font-bold uppercase tracking-widest">{badge}</span>}
       <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" />
    </div>
  </div>
);

const SettingsPage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">System Settings</h1>
        <p className="text-slate-500 text-sm">Manage your API integrations, notifications, and team preferences.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
           <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <Key className="w-5 h-5 text-primary" />
              <h2 className="text-base font-bold text-slate-800 uppercase tracking-tight">API & Integrations</h2>
           </div>
           <div className="p-2">
              <SettingsItem 
                icon={Database} 
                title="Supabase Client" 
                description="Connected to: acquijfyimpyfwmapkqa.supabase.co" 
                badge="Active" 
              />
              <SettingsItem 
                icon={Monitor} 
                title="Azure OpenAI" 
                description="Model: gpt-5.2-chat | Deployment Active" 
                badge="Premium" 
              />
              <SettingsItem 
                icon={Smartphone} 
                title="Telegram Alert Bot" 
                description="Token: 8642006872:AAHsKE... Active" 
                badge="Live" 
              />
              <SettingsItem 
                icon={Shield} 
                title="Firecrawl Monitoring" 
                description="Search Engine: Enabled | API Key Active" 
              />
           </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
           <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <Bell className="w-5 h-5 text-primary" />
              <h2 className="text-base font-bold text-slate-800 uppercase tracking-tight">Notification Preferences</h2>
           </div>
           <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                 <div>
                    <h4 className="text-sm font-bold text-slate-800">Biosecurity Alert Broadcasts</h4>
                    <p className="text-xs text-slate-500">Automatically notify Telegram groups of detected biosecurity spikes.</p>
                 </div>
                 <div className="w-10 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1 shadow-sm"></div>
                 </div>
              </div>
              <div className="flex items-center justify-between">
                 <div>
                    <h4 className="text-sm font-bold text-slate-800">High Severity Shipment Holds</h4>
                    <p className="text-xs text-slate-500">Notify immediately when a shipment changes status to 'Held'.</p>
                 </div>
                 <div className="w-10 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1 shadow-sm"></div>
                 </div>
              </div>
              <div className="flex items-center justify-between">
                 <div>
                    <h4 className="text-sm font-bold text-slate-800">Weekly Intelligence Reports</h4>
                    <p className="text-xs text-slate-500">Compiled trends and risks summary sent every Monday.</p>
                 </div>
                 <div className="w-10 h-6 bg-slate-200 rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute left-1 shadow-sm"></div>
                 </div>
              </div>
           </div>
        </section>
      </div>

      <div className="flex justify-end pt-4">
         <button className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg hover:shadow-primary/30 transition-all text-sm uppercase tracking-widest">
            <Check className="w-4 h-4" /> Save all changes
         </button>
      </div>
    </div>
  );
};

export default SettingsPage;
