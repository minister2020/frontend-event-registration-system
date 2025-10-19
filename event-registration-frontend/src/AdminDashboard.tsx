import React, { useEffect, useState } from "react";

type DashboardStats = {
  totalRegistrations: number;
  totalFathers: number;
  totalMothers: number;
  totalChildren: number;
  totalKindergartenOrPrimary: number;
  totalJuniorSecondary: number;
  totalSeniorSecondary: number;
  totalUndergraduateOrGraduate: number;
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalRegistrations: 0,
    totalFathers: 0,
    totalMothers: 0,
    totalChildren: 0,
    totalKindergartenOrPrimary: 0,
    totalJuniorSecondary: 0,
    totalSeniorSecondary: 0,
    totalUndergraduateOrGraduate: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = () => {
    setLoading(true);
    fetch("http://localhost:8080/api/admin/dashboard")
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load dashboard");
        return r.json();
      })
      .then((data) => {
        setStats(data);
        setError("");
      })
      .catch(() => setError("⚠️ Unable to fetch dashboard data"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDashboard();
    // Auto-refresh every 10 seconds
    const interval = setInterval(fetchDashboard, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h1 className="title">📊 Admin Dashboard</h1>

      {loading ? (
        <p>Loading dashboard...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <h2>Total Registrations</h2>
            <p>{stats.totalRegistrations}</p>
          </div>
          <div className="stat-card">
            <h2>Total Fathers</h2>
            <p>{stats.totalFathers}</p>
          </div>
          <div className="stat-card">
            <h2>Total Mothers</h2>
            <p>{stats.totalMothers}</p>
          </div>
          <div className="stat-card">
            <h2>Total Children</h2>
            <p>{stats.totalChildren}</p>
          </div>
          <div className="stat-card">
            <h2>Kindergarten / Primary</h2>
            <p>{stats.totalKindergartenOrPrimary}</p>
          </div>
          <div className="stat-card">
            <h2>Junior Secondary</h2>
            <p>{stats.totalJuniorSecondary}</p>
          </div>
          <div className="stat-card">
            <h2>Senior Secondary</h2>
            <p>{stats.totalSeniorSecondary}</p>
          </div>
          <div className="stat-card">
            <h2>Undergraduate / Graduate</h2>
            <p>{stats.totalUndergraduateOrGraduate}</p>
          </div>
        </div>
      )}

      <button onClick={fetchDashboard} className="btn refresh-btn">
        🔄 Refresh
      </button>
    </div>
  );
}
