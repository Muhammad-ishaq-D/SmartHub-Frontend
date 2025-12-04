import React from "react";

export default function UpcomingMeetings() {
  return (
    <div
      className="bg-white rounded-xl p-4 shadow-sm border border-gray-200   w-full lg:w-[100%]  h-70 flex flex-col justify-between">
      
      <h3 className="font-semibold text-sm">Reminders</h3>

      <div className="flex items-start gap-3">
        <div className="flex-1">
          <p className="font-semibold text-sm">Meeting with Arc Company</p>
          <p className="text-xs text-gray-400 mt-1">02:00 pm - 04:00 pm</p>
        </div>

        <button className="px-2 py-1 text-xs bg-emerald-600 text-white rounded-md">
          Start
        </button>
      </div>
    </div>
  );
}
