
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaUniversity,
  FaBars,
  FaTimes,
  FaHome,
  FaMapMarkedAlt,
  FaMapMarkerAlt,
  FaInfoCircle,
  FaEnvelope,
  FaSearch,
  FaSignInAlt,
  FaUserPlus,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/", icon: <FaHome /> },
    { name: "Campus Map", path: "/map", icon: <FaMapMarkedAlt /> },
    { name: "Locations", path: "/locations", icon: <FaMapMarkerAlt /> },
    { name: "About", path: "/about", icon: <FaInfoCircle /> },
    { name: "Contact", path: "/contact", icon: <FaEnvelope /> },
  ];

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition-all duration-300 ${
      isActive
        ? "bg-blue-100 text-blue-900"
        : "text-gray-600 hover:bg-blue-50 hover:text-blue-900"
    }`;

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/locations?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
      setMenuOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-5 lg:px-6">

        <div className="min-h-20 flex items-center justify-between gap-3">

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-gradient-to-br from-blue-950 to-blue-700 text-white p-3 rounded-xl shadow-md">
              <FaUniversity size={24} />
            </div>

            <div>
              <h1 className="text-base md:text-lg font-extrabold text-blue-950 whitespace-nowrap">
                Shreeyash Campus
              </h1>
              <p className="text-[10px] md:text-xs text-gray-500 font-medium">
                Campus Navigation System
              </p>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={linkStyle}
              >
                {link.icon}
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Search */}
          <form
            onSubmit={handleSearch}
            className="hidden xl:flex items-center bg-gray-100 rounded-full px-3 py-2 border border-gray-200 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 transition-all w-48"
          >
            <FaSearch className="text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="bg-transparent outline-none px-2 w-full text-sm text-gray-700"
            />

            <button type="submit" aria-label="Search">
              <FaSearch className="text-blue-900" />
            </button>
          </form>

          {/* Login and Register */}
          <div className="hidden md:flex items-center gap-2 shrink-0">

            <NavLink
              to="/login"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-sm transition ${
                  isActive
                    ? "bg-blue-100 text-blue-900"
                    : "text-blue-900 border border-blue-900 hover:bg-blue-50"
                }`
              }
            >
              <FaSignInAlt />
              Login
            </NavLink>

            <NavLink
              to="/register"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-sm transition ${
                  isActive
                    ? "bg-blue-700 text-white"
                    : "bg-blue-900 text-white hover:bg-blue-800"
                }`
              }
            >
              <FaUserPlus />
              Register
            </NavLink>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-2xl text-blue-950 p-2"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden pb-5 space-y-3 border-t border-gray-100 pt-4">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={linkStyle}
              >
                {link.icon}
                {link.name}
              </NavLink>
            ))}

            {/* Mobile Search */}
            <form
              onSubmit={handleSearch}
              className="flex items-center bg-gray-100 rounded-full px-4 py-3 border border-gray-200"
            >
              <FaSearch className="text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search campus locations..."
                className="bg-transparent outline-none px-3 w-full text-sm"
              />

              <button type="submit" aria-label="Search">
                <FaSearch className="text-blue-900" />
              </button>
            </form>

            {/* Mobile Login */}
            <NavLink
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex justify-center items-center gap-2 border border-blue-900 text-blue-900 px-5 py-3 rounded-full font-semibold"
            >
              <FaSignInAlt />
              Login
            </NavLink>

            {/* Mobile Register */}
            <NavLink
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="flex justify-center items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-5 py-3 rounded-full font-semibold"
            >
              <FaUserPlus />
              Register
            </NavLink>

          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;
