import React from 'react';

const ProjectProgress = () => {
  const progress = 41; 

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 w-full lg:w-[100%]  flex flex-col items-center">
      <h3 className="text-xl font-bold text-gray-900 mb-8">Project Progress</h3>
      
      
      <div className="flex items-center justify-center mb-8">
        <div className="relative w-56 h-56">
        
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="112"
              cy="112"
              r="100"
              fill="none"
              stroke="#f3f4f6"
              strokeWidth="24"
            />
           
            <circle
              cx="112"
              cy="112"
              r="100"
              fill="none"
              stroke="#059669"
              strokeWidth="24"
              strokeDasharray={`${2 * Math.PI * 100 * (progress / 100)} ${2 * Math.PI * 100}`}
              strokeLinecap="round"
            />
        
            <defs>
              <pattern
                id="stripe"
                patternUnits="userSpaceOnUse"
                width="8"
                height="8"
                patternTransform="rotate(45)"
              >
                <rect width="4" height="8" fill="#374151" />
                <rect x="4" width="4" height="8" fill="transparent" />
              </pattern>
            </defs>
            <circle
              cx="112"
              cy="112"
              r="100"
              fill="none"
              stroke="url(#stripe)"
              strokeWidth="24"
              strokeDasharray={`${2 * Math.PI * 100 * (35 / 100)} ${2 * Math.PI * 100}`}
              strokeDashoffset={`${-2 * Math.PI * 100 * (progress / 100)}`}
              strokeLinecap="round"
            />
          </svg>
        
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold text-gray-900">{progress}%</span>
            <span className="text-sm text-gray-500 mt-1">Project Ended</span>
          </div>
        </div>
      </div>
     
      <div className="flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-emerald-600 rounded-full" />
          <span className="text-gray-700 font-medium">Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-800 rounded-full" />
          <span className="text-gray-700 font-medium">In Progress</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 relative overflow-hidden rounded-full">
            <div 
              className="w-full h-full"
              style={{
                background: `repeating-linear-gradient(
                  45deg,
                  #d1d5db,
                  #d1d5db 2px,
                  transparent 2px,
                  transparent 4px
                )`
              }}
            />
          </div>
          <span className="text-gray-700 font-medium">Pending</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectProgress;
