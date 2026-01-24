import { NavLink, Outlet } from "react-router-dom";

const Analysis = () => {
  const tabClass =
    "px-4 py-2 text-semibold-2x1 rounded-md text-blue-600 hover:bg-blue-100 dark:text-blue-500 dark:hover:bg-blue-300";

  const activeTab =
    "px-4 py-2 text-sm rounded-md bg-blue-600 text-white";

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-black">
          Competitor Analysis
        </h1>
        <p className="text-semibold text-blue-500">
          Analyze competitors across traffic, SEO, and performance metrics.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-blue-700 pb-2">
        <NavLink to="analysisoverview" className={({ isActive }) => isActive ? activeTab : tabClass}>
          Overview
        </NavLink>
        <NavLink to="analysismetrics" className={({ isActive }) => isActive ? activeTab : tabClass}>
          Metrics
        </NavLink>
        <NavLink to="comparison" className={({ isActive }) => isActive ? activeTab : tabClass}>
          Comparison
        </NavLink>
        <NavLink to="trends" className={({ isActive }) => isActive ? activeTab : tabClass}>
          Trends
        </NavLink>
      </div>

      {/* Sub-page content */}
      <Outlet />
    </div>
  );
};

export default Analysis;
