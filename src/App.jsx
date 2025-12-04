import React, { useState } from "react";
import { BrowserRouter } from "react-router-dom";

import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";

import AppRoutes from "./routes/AppRoutes";

function App() {

  const [activeMenu, setActiveMenu] = useState("dashboard");

  return (
    <BrowserRouter>
      <div className="flex h-screen">

      {/* Sidebar is here........................................................................ */}
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

 
        <div className="flex flex-col flex-1">

        {/* Header is placed Here............................................ */}
          <Header />

        {/* Main  Content Pages is Here............................... */}
          <div className="p-6">
            <AppRoutes />
          </div>

        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;
