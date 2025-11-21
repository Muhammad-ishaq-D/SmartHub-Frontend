import React, { useState } from 'react';
const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto">
          {/* Page Header */}
          <div className="bg-gradient-to-r from-emerald-50 to-white border-b border-gray-200 px-8 py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
                <p className="text-gray-600">Welcome back! Here's your performance overview.</p>
              </div>
              <div className="flex gap-3">
                <button className="px-6 py-3 bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 rounded-xl flex items-center gap-2 transition-all font-semibold shadow-sm">
                  <Upload size={18} />
                  Import Data
                </button>
                <button className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-xl flex items-center gap-2 transition-all font-semibold shadow-lg shadow-emerald-500/30">
                  <Plus size={18} />
                  Add Project
                </button>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-8">
            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Projects" value="24" subtitle="Increased from last month" />
              <StatCard title="Ended Projects" value="10" subtitle="Increased from last month" />
              <StatCard title="Running Projects" value="12" subtitle="Increased from last month" />
              <StatCard title="Pending Projects" value="2" subtitle="On Discussion" />
            </div>

            {/* Quick Stats */}
            <QuickStats />

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-8">
                <ProjectAnalyticsChart />
                <UpcomingMeetings />
              </div>
              
              {/* Right Column */}
              <div className="space-y-8">
                <TeamMembers />
                <TimeTracker />
              </div>
            </div>

            {/* Active Projects */}
            <ActiveProjects />

            {/* Bottom Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <RecentActivity />
              <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Performance Summary</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <p className="text-sm font-semibold text-gray-700">Tasks Completed</p>
                      <p className="text-sm font-bold text-emerald-600">87%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-full w-[87%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <p className="text-sm font-semibold text-gray-700">Quality Score</p>
                      <p className="text-sm font-bold text-blue-600">92%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-full w-[92%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <p className="text-sm font-semibold text-gray-700">Team Efficiency</p>
                      <p className="text-sm font-bold text-amber-600">78%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-amber-500 to-amber-600 h-full w-[78%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;