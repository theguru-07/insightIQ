import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const role = localStorage.getItem("role");
  const [collapsed, setCollapsed] = useState(false);

  const sidebarWidth = collapsed ? "w-20" : "w-64";

  const baseLink =
    "flex items-center gap-3 px-4 py-2 text-sm rounded-md text-gray-300 hover:bg-gray-800 transition";

  const activeLink =
    "flex items-center gap-3 px-4 py-2 text-sm rounded-md bg-blue-600 text-white";

  const NavItem = ({ to, icon, label }) => (
    <NavLink
      to={to}
      className={({ isActive }) => (isActive ? activeLink : baseLink)}
    >
      <span className="text-lg">{icon}</span>
      {!collapsed && <span>{label}</span>}
    </NavLink>
  );

  /* ---------------- Desktop Sidebar ---------------- */
  const DesktopSidebar = (
    <motion.aside
      animate={{ width: collapsed ? 80 : 256 }}
      className="hidden md:flex flex-col bg-gray-900 border-r border-gray-800 min-h-screen"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 text-white">
        {!collapsed && (
          <span className="text-lg font-bold">
            Insight<span className="text-blue-500">IQ</span>
          </span>
        )}
        <button onClick={() => setCollapsed(!collapsed)} className="text-gray-400">
          {collapsed ? "➡️" : "⬅️"}
        </button>
      </div>

      {/* Nav */}
      <nav className="px-2 space-y-1">
        <NavItem to="/dashboard" icon="📊" label="Dashboard" />
        <NavItem to="/competitors" icon="🏢" label="Competitors" />
        <NavItem to="/analysis" icon="📈" label="Analysis" />
        <NavItem to="/reports" icon="📄" label="Reports" />

        {role === "admin" && (
          <>
            {!collapsed && (
              <div className="mt-4 mb-1 px-4 text-xs text-gray-500 uppercase">
                Admin
              </div>
            )}
            <NavItem to="/admin" icon="⚙️" label="Admin Panel" />
            <NavItem to="/admin/users" icon="👥" label="Users" />
          </>
        )}
      </nav>
    </motion.aside>
  );

  /* ---------------- Mobile Drawer Sidebar ---------------- */
  const MobileSidebar = (
    <AnimatePresence>
      {mobileOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black z-40 md:hidden"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed top-0 left-0 w-64 h-full bg-gray-900 z-50 md:hidden"
          >
            <div className="px-5 py-4 text-xl font-bold text-white">
              Compete<span className="text-blue-500">IQ</span>
            </div>

            <nav className="px-3 space-y-2">
              <NavItem to="/dashboard" icon="📊" label="Dashboard" />
              <NavItem to="/competitors" icon="🏢" label="Competitors" />
              <NavItem to="/analysis" icon="📈" label="Analysis" />
              <NavItem to="/reports" icon="📄" label="Reports" />

              {role === "admin" && (
                <>
                  <div className="mt-4 mb-1 px-4 text-xs text-gray-500 uppercase">
                    Admin
                  </div>
                  <NavItem to="/admin" icon="⚙️" label="Admin Panel" />
                  <NavItem to="/admin/users" icon="👥" label="Users" />
                </>
              )}
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {DesktopSidebar}
      {MobileSidebar}
    </>
  );
};

export default Sidebar;
