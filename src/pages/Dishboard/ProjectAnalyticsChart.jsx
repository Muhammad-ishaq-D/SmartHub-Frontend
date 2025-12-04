import React from 'react';

const ProjectAnalyticsChart = () => {
  const data = [
    { day: 'S', height: 45 },
    { day: 'M', height: 70 },
    { day: 'T', height: 55 },
    { day: 'W', height: 90 },
    { day: 'T', height: 65 },
    { day: 'F', height: 75 },
    { day: 'S', height: 85 },
  ];

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 w-full lg:w-[100%]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">Project Analytics</h3>

        <select className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-emerald-500">
          <option>This Week</option>
          <option>This Month</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="flex items-end justify-between gap-2 h-48">
        {data.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center flex-1 gap-2">

            <div className="w-full relative h-36">
              <div
                className={`absolute bottom-0 w-full rounded-t-md transition-all ${
                  idx % 2 === 0
                    ? "bg-gray-200 hover:bg-gray-300"
                    : "bg-gradient-to-t from-emerald-500 to-emerald-400 hover:from-emerald-600 hover:to-emerald-500"
                }`}
                style={{ height: `${item.height}%` }}
              ></div>
            </div>

            <span className="text-xs font-semibold text-gray-600">{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectAnalyticsChart;
