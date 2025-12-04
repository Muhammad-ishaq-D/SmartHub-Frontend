import React from 'react';
import { Plus } from 'lucide-react';
const ProjectList = () => {
  const projects = [
    { name: 'Develop API Endpoints', date: 'Nov 06, 2024', color: 'from-blue-500 to-blue-600', icon: '⚡' },
    { name: 'Onboarding Flow', date: 'Nov 25, 2024', color: 'from-cyan-500 to-cyan-600', icon: '🎯' },
    { name: 'Build Dashboard', date: 'Nov 30, 2024', color: 'from-green-500 to-green-600', icon: '📊' },
    { name: 'Optimize Page Load', date: 'Dec 4, 2024', color: 'from-yellow-500 to-yellow-600', icon: '⚙️' },
    { name: 'Cross-Browser Testing', date: 'Dec 4, 2024', color: 'from-purple-500 to-purple-600', icon: '🔍' },
  ];

  return (
    <div className="bg-white rounded-2xl p-7 shadow-lg border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Project</h3>
        <button className="flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-bold transition-colors">
          <Plus size={18} />
          New
        </button>
      </div>
      <div className="space-y-3">
        {projects.map((project, idx) => (
          <div key={idx} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-all cursor-pointer">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center text-white shadow-md text-lg`}>
              {project.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-900 text-sm truncate">{project.name}</p>
              <p className="text-xs text-gray-500">Due date: {project.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ProjectList;