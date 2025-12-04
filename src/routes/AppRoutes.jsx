
import React from "react";
import { Routes, Route } from "react-router-dom";
import Calender from "../pages/SidebarPages/Calender.jsx";
import DishboardLayout from "../layouts/DishboardLayout";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<DishboardLayout />} />
      <Route path="/tasks" element={<h1 className="text-xl font-bold">Tasks Page</h1>} />
      <Route path="/calendar" element={<Calender />} />
      <Route path="/analytics" element={<h1 className="text-xl font-bold">Analytics Page</h1>} />
      <Route path="/team" element={<h1 className="text-xl font-bold">Team Page</h1>} />
    </Routes>
  );
};

export default AppRoutes;
