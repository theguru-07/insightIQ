import { NavLink, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();

  const [isAuth, setIsAuth] = useState(false);
  const [role, setRole] = useState("analyst");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role"); // admin / analyst

    setIsAuth(Boolean(token));
    setRole(userRole || "analyst");

    if (localStorage.getItem("theme") === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  /* ---------------- Actions ---------------- */

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/competitors?domain=${search}`);
    setSearch("");
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", !darkMode ? "dark" : "light");
  };

  /* ---------------- Styles ---------------- */

  const baseLink =
    "text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600";
  const activeLink =
    "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1";

  return (
    <header className="bg-white dark:bg-gray-900 border-b dark:border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/dashboard" className="text-xl font-bold text-blue-600">
          InsightIQ
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? activeLink : baseLink}>
            Dashboard
          </NavLink>

          <NavLink to="/competitors" className={({ isActive }) => isActive ? activeLink : baseLink}>
            Competitors
          </NavLink>

          <NavLink to="/analysis" className={({ isActive }) => isActive ? activeLink : baseLink}>
            Analysis
          </NavLink>

          <NavLink to="/reports" className={({ isActive }) => isActive ? activeLink : baseLink}>
            Reports
          </NavLink>

          {role === "admin" && (
            <NavLink to="/admin" className={({ isActive }) => isActive ? activeLink : baseLink}>
              Admin
            </NavLink>
          )}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-4">

          {/* Search */}
          {isAuth && (
            <form onSubmit={handleSearch} className="hidden md:block">
              <input
                type="text"
                placeholder="Search domain (e.g. amazon.com)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="px-3 py-1.5 text-sm rounded-md border dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none"
              />
            </form>
          )}

          {/* Dark Mode */}
          <button onClick={toggleTheme} className="text-xl">
            {darkMode ? "🌙" : "☀️"}
          </button>

          {/* Notifications */}
          {isAuth && (
            <button className="relative text-gray-600 dark:text-gray-300">
              🔔
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
                3
              </span>
            </button>
          )}

          {/* Profile */}
          {isAuth ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="w-9 h-9 rounded-full bg-blue-600 text-white font-semibold"
              >
                I
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded shadow-md">
                  <Link to="/profile" className="block px-4 py-2 text-sm text-white hover:bg-gray-100 dark:hover:bg-gray-700">
                    Profile
                  </Link>
                  <Link to="/settings" className="block px-4 py-2 text-sm text-white hover:bg-gray-100 dark:hover:bg-gray-700">
                    Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="px-4 py-2 bg-blue-600 text-white rounded-md">
              Login
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-700 px-5 py-4 space-y-4">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/competitors">Competitors</Link>
          <Link to="/analysis">Analysis</Link>
          <Link to="/reports">Reports</Link>
          {role === "admin" && <Link to="/admin">Admin</Link>}
        </div>
      )}
    </header>
  );
};

export default Navbar;
