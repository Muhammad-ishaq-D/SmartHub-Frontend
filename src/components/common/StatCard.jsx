import React from 'react';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
const StatCard = ({ title, value, subtitle, icon: Icon, color = 'emerald' }) => {
  const colorMap = {
    emerald: { bg: 'bg-gradient-to-br from-emerald-500 to-emerald-700', icon: 'text-emerald-200', badge: 'bg-white/20' },
    blue: { bg: 'bg-white', text: 'text-gray-900', border: 'border border-gray-200' },
  };

  const isHighlight = title === 'Total Projects';

  return (
    <div className={`rounded-2xl p-6 transition-all duration-300 hover:shadow-xl ${
      isHighlight 
        ? `${colorMap.emerald.bg} text-white shadow-lg shadow-emerald-500/30`
        : `${colorMap.blue.bg} ${colorMap.blue.border} hover:border-emerald-300`
    }`}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className={`text-sm font-medium mb-1 ${isHighlight ? 'text-emerald-100' : 'text-gray-600'}`}>
            {title}
          </p>
          <h3 className={`text-4xl font-bold ${isHighlight ? 'text-white' : 'text-gray-900'}`}>
            {value}
          </h3>
        </div>
        <div className={`p-3 rounded-xl ${isHighlight ? colorMap.emerald.badge : 'bg-gray-100'}`}>
          <TrendingUp size={20} className={isHighlight ? 'text-white' : 'text-emerald-600'} />
        </div>
      </div>
      <div className={`flex items-center gap-2 text-sm font-medium ${isHighlight ? 'text-emerald-100' : 'text-emerald-600'}`}>
        <ArrowUpRight size={14} />
        <span>{subtitle}</span>
      </div>
    </div>
  );
};

export default StatCard;