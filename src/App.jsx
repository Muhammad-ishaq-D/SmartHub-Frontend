import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

function App() {

  const [activeMenu, setActiveMenu] = useState("dashboard");  

  return (
    <BrowserRouter>
      <div className="flex h-screen">

        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
        <div className="flex flex-col flex-1">

          
          <Header />

        
          <div className="p-6">
            <Routes>
              <Route path="/" element={<h1 className="text-xl font-bold">Dashboard Page</h1>} />
              <Route path="/tasks" element={<h1 className="text-xl font-bold">Tasks Page</h1>} />
              <Route path="/calendar" element={<h1 className="text-xl font-bold">Calendar Page</h1>} />
              <Route path="/analytics" element={<h1 className="text-xl font-bold">Analytics Page</h1>} />
              <Route path="/team" element={<h1 className="text-xl font-bold">Team Page</h1>} />
            </Routes>
          </div>

        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;
