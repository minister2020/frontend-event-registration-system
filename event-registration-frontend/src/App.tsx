import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import EventRegistration from "./EventRegistration";
import AdminDashboard from "./AdminDashboard";
import "./App.css";

export default function App() {
  return (
    <Router>
      <nav className="navbar">
        <h2>🎟 Event Portal</h2>
        <ul>
          <li>
            <Link to="/">Register</Link>
          </li>
          <li>
            <Link to="/admin">Admin Dashboard</Link>
          </li>
        </ul>
      </nav>

      <div className="content">
        <Routes>
          <Route path="/" element={<EventRegistration />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}
