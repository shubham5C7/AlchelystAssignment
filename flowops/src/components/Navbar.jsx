import React from "react";
import { useNavigate } from "react-router-dom";

export const Navbar = () => {
  const navigate = useNavigate()
  return (
    <div className="flex items-center justify-between px-6 py-1 bg-white shadow-sm ">
      <h1
      onClick={()=>{navigate("/")}}
      className="text-3xl font-bold bg-linear-to-r from-blue-600 to-purple-900 bg-clip-text text-transparent"> WorkFlow </h1>
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 bg-blue-500 text-white flex items-center justify-center rounded-full">
          SS
        </div>
      </div>
    </div>
  );
};
