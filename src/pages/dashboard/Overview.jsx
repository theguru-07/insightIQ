// src/pages/dashboard/Overview.jsx
import StatCard from "./components/StatCard";
import AlertList from "./components/AlertList";

const Overview = () => {
  return (
    <div className="space-y-6">

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Competitors" value="42" />
        <StatCard title="Avg Growth Rate" value="12.4%" />
        <StatCard title="Top Performing Brand" value="BrandX" />
        <StatCard title="Active Alerts" value="3" />
      </div>

      {/* Alerts */}
      <AlertList />

    </div>
  );
};

export default Overview;
