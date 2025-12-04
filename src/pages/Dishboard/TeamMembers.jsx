import React from "react";
import { Plus } from "lucide-react";

const TeamMembers = () => {
  const members = [
    { name: 'Sara Ali', role: 'UI Designer', status: 'online', tasks: 9 },
    { name: 'Hina Tahir', role: 'Backend Dev', status: 'online', tasks: 3 },
    { name: 'Muhammad Wisal', role: 'Frontend Dev', status: 'away', tasks: 11 },
    { name: 'Mashal Khan', role: 'Project Manager', status: 'online', tasks: 7 },
  ];

  return (
    <div
  className="
    bg-white rounded-2xl p-7 shadow-sm border border-gray-200
    w-full lg:w-[100%]   /* WIDTH */

  "
>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">Team Members</h3>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-all">
          <Plus size={18} className="text-emerald-600" />
        </button>
      </div>

      <div className="space-y-3">
        {members.map((member, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all"
          >
          
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-emerald-400 to-emerald-600">
                <img
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`}
                  alt={member.name}
                  className="w-full h-full"
                />
              </div>

             
              <div
                className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                  member.status === "online" ? "bg-green-500" : "bg-yellow-500"
                }`}
              />
            </div>

           
            <div className="flex-1">
              <p className="font-semibold text-sm text-gray-900">{member.name}</p>
              <p className="text-xs text-gray-500">{member.role}</p>
            </div>

         
            <span className="text-xs font-bold px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-lg">
              {member.tasks} tasks
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamMembers;
