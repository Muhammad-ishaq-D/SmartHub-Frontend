import React, { useState } from "react";
import { Upload, Plus } from "lucide-react";
import { Outlet } from "react-router-dom";
import ProjectAnalyticsChart from "../pages/Dishboard/ProjectAnalyticsChart";
import UpcomingMeetings from "../pages/Dishboard/UpcomingMeetings";
import TeamMembers from "../pages/Dishboard/TeamMembers";
import TimeTracker from "../pages/Dishboard/TimeTracker";
import ProjectProgress from "../pages/Dishboard/ProjectProgress";
import StatCard from "../components/common/StatCard";
import ProjectList from "../pages/Dishboard/ProjectList";

const DishboardLayout = () => {


  const [showProjectModal, setShowProjectModal] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectDesc, setProjectDesc] = useState("");

 
  const handleImportData = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const importedData = e.target.result;
      console.log("Imported File Content:", importedData);

      alert("File imported successfully!");
    };

    reader.readAsText(file);
  };


  const handleAddProject = () => {
    if (!projectName.trim()) {
      alert("Project Name is required.");
      return;
    }

    const newProject = {
      name: projectName,
      description: projectDesc,
    };

    console.log("New Project:", newProject);
    alert("Project added successfully!");

    // Reset state
    setShowProjectModal(false);
    setProjectName("");
    setProjectDesc("");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* -------------------- HEADER -------------------- */}
      <header className="bg-white px-8 py-8 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-1">Dashboard</h1>
          <p className="text-gray-600">
            Plan, prioritize, and accomplish your tasks with ease.
          </p>
        </div>

        <div className="flex gap-4">

          {/* -------- IMPORT DATA BUTTON -------- */}
          <div>
            <input
              type="file"
              id="import-file"
              className="hidden"
              onChange={handleImportData}
              accept=".json, .csv"
            />

            <label
              htmlFor="import-file"
              className="px-5 py-3 bg-white border border-gray-300 
              hover:bg-gray-100 rounded-xl flex items-center gap-2
              text-gray-700 font-semibold transition cursor-pointer"
            >
              <Upload size={18} /> Import Data
            </label>
          </div>

          {/* -------- ADD PROJECT BUTTON -------- */}
          <button
            onClick={() => setShowProjectModal(true)}
            className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700
            text-white font-semibold rounded-xl flex items-center gap-2 shadow-md transition"
          >
            <Plus size={18} /> Add Project
          </button>

        </div>
      </header>

      {/* -------------------- MAIN CONTENT -------------------- */}
      <main className="flex-1 overflow-y-auto p-8">

        {/* ========== STAT CARDS ========== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Projects" value="35" subtitle="Increased from last month" />
          <StatCard title="Ended Projects" value="10" subtitle="Increased from last month" />
          <StatCard title="Running Projects" value="15" subtitle="Increased from last month" />
          <StatCard title="Pending Projects" value="5" subtitle="On Discuss" />
        </div>

        {/* ========== MAIN GRID ========== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* -------- Col 1 -------- */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <ProjectAnalyticsChart className="h-72" />
            <TeamMembers className="h-64" />
          </div>

          {/* -------- Col 2 -------- */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <UpcomingMeetings className="h-64" />
            <ProjectProgress className="h-69" />
          </div>

          {/* -------- Col 3 -------- */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <ProjectList className="h-64" />
            <TimeTracker className="h-72" />
          </div>

        </div>
      </main>

      {/* -------------------- Add Project Modal -------------------- */}
      {showProjectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-96 shadow-lg">

            <h2 className="text-xl font-bold mb-4">Add New Project</h2>

            <input
              type="text"
              placeholder="Project Name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg mb-3"
            />

            <textarea
              placeholder="Project Description"
              value={projectDesc}
              onChange={(e) => setProjectDesc(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg mb-3"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowProjectModal(false)}
                className="px-4 py-2 bg-gray-200 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleAddProject}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg"
              >
                Add
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default DishboardLayout;
