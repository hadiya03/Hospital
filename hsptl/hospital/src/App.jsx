import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar";
import Doctors from "./pages/Doctors";
import Home from "./pages/Home";
import Appointments from "./pages/Appointments";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Patients from "./pages/Patients";

export default function App() {
  return (
    <Router>
      <div >
        {/* Navbar at top */}
        <Navbar />

        {/* Routes */}
        <div className="p-4">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/home" element={<Home />} />
            <Route path="/" element={<Home />} />
            <Route path="/appointments" element={<Appointments/>} />
            <Route path="/patients" element={<Patients />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}