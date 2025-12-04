import React from "react";
import { Search, Mail, Bell } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-gray-50 border-b border-gray-200 px-8 py-4 flex items-center justify-between">

      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative flex-1 bg-white rounded-lg shadow-sm border border-gray-300">

          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />

          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs text-gray-500">
            ⌘ F
          </kbd>

          <input
            type="text"
            placeholder="Search task"
            className="w-full pl-10 pr-14 py-2 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        
        <button className="bg-white p-2 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-100 transition">
          <Mail size={20} className="text-gray-600" />
        </button>

        <button className="bg-white p-2 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-100 transition">
          <Bell size={20} className="text-gray-600" />
        </button>
        <div className="flex items-center gap-3 ml-2">
          <div className="w-10 h-10 bg-pink-500 rounded-full overflow-hidden">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Totok"
              alt="User"
              className="w-full h-full"
            />
          </div>

          <div>
            <p className="text-sm font-semibold">Muhammad Wisal</p>
            <p className="text-xs text-gray-500">mwisal800450@mail.com</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
