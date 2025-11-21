import React from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Calendar, 
  BarChart3, 
  Users, 
  Settings, 
  HelpCircle, 
  LogOut
} from 'lucide-react';

import { Link } from "react-router-dom";

const Sidebar = ({ activeMenu, setActiveMenu }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'tasks', icon: CheckSquare, label: 'Tasks', badge: '2' },
    { id: 'calendar', icon: Calendar, label: 'Calendar' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'team', icon: Users, label: 'Team' },
  ];

  const generalItems = [
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'help', icon: HelpCircle, label: 'Help' },
    { id: 'logout', icon: LogOut, label: 'Logout' },
  ];

  return (
    <aside className="w-64 bg-gray-50 h-screen p-6 flex flex-col">

   
      <div className="flex items-center gap-2 mb-8">
        <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
          <CheckSquare className="text-white" size={24} />
        </div>
        <span className="text-xl font-bold">SmartHub</span>
      </div>

    
      <div className="mb-4">
        <p className="text-xs text-gray-500 uppercase mb-3 font-semibold">Menu</p>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                to={item.id === "dashboard" ? "/" : `/${item.id}`}
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  activeMenu === item.id
                    ? "bg-emerald-600 text-white"
                    : "text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Icon size={20} />
                <span className="flex-1 text-left">{item.label}</span>

                {item.badge && (
                  <span className="bg-emerald-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

     
      <div className="mt-4">
        <p className="text-xs text-gray-500 uppercase mb-3 font-semibold">General</p>
        <nav className="space-y-1">
          {generalItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-200 transition-colors"
              >
                <Icon size={20} />
                <span className="flex-1 text-left">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 bg-gray-900 rounded-lg p-4 text-white">
        <p className="text-sm font-semibold mb-2">Download our Mobile App</p>
        <p className="text-xs text-gray-400 mb-3">Get it on android or iOS</p>
        <button className="w-full bg-emerald-600 hover:bg-emerald-700 py-2 rounded-lg text-sm font-medium transition-colors">
          Download
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;
