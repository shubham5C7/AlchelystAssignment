import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import { Navbar } from "./components/Navbar";
import { Topbar } from "./components/Topbar";

import NavWorkflows from "./pages/NavWorkflows";
import Payments from "./pages/Payments";
import Reports from "./pages/Reports";
import OtherWorkflows from "./pages/OtherWorkflows";
import CapitalEvents from "./pages/CapitalEvents";
import Home from "./pages/Home";

import { SearchProvider } from "./context/SearchContext";

const App = () => {
  return (
    <SearchProvider>
      <BrowserRouter>
        <div className="h-screen flex flex-col overflow-hidden">
          <Navbar />

          <div className="flex flex-1 overflow-hidden">
            <Sidebar />

            <div className="flex-1 flex flex-col bg-gray-100">
              <Topbar />

              <div className="flex-1 p-6 overflow-hidden">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/nav-workflows" element={<NavWorkflows />} />
                  <Route path="/payments" element={<Payments />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/capital-events" element={<CapitalEvents />} />
                  <Route path="/other-workflows" element={<OtherWorkflows />} />
                </Routes>
              </div>

            </div>
          </div>
        </div>
      </BrowserRouter>
    </SearchProvider>
  );
};

export default App;