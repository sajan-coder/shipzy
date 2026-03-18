"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Container, 
  AlertTriangle, 
  TrendingUp, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Plus
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/" },
    { name: "Shipments", icon: Container, href: "/shipments" },
    { name: "Alerts", icon: AlertTriangle, href: "/alerts" },
    { name: "Trends", icon: TrendingUp, href: "/trends" },
    { name: "Settings", icon: Settings, href: "/settings" },
  ];

  return (
    <div 
      className={cn(
        "relative flex flex-col h-full bg-white border-r border-slate-200 transition-all duration-300 ease-in-out z-20",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo Area */}
      <div className="flex items-center gap-4 px-4 h-16 border-b border-slate-200">
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
          <span className="font-bold text-sm tracking-tighter">SZ</span>
        </div>
        {!isCollapsed && (
          <span className="font-bold text-lg text-slate-800 tracking-tight">Shipzy</span>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-grow flex flex-col py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive 
                  ? "bg-primary text-white shadow-sm" 
                  : "text-slate-600 hover:bg-slate-100"
              )}
            >
              <item.icon className={cn("flex-shrink-0 w-5 h-5", isActive ? "text-white" : "text-slate-400")} />
              {!isCollapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </div>

      {/* Footer / Quick Actions */}
      <div className="p-4 border-t border-slate-200">
        {!isCollapsed ? (
          <button className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            <span>New Shipment</span>
          </button>
        ) : (
          <button className="flex items-center justify-center w-8 h-8 mx-auto rounded-lg bg-primary text-white hover:bg-primary-dark transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Collapse Toggle */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary transition-colors shadow-sm"
      >
        {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </div>
  );
};

export default Sidebar;
