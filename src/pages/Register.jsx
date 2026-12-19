
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaCompass,
  FaSearch,
  FaMapMarkerAlt,
  FaBuilding,
  FaBook,
  FaLaptop,
  FaFlask,
  FaUtensils,
  FaCar,
  FaArrowRight,
  FaRoute,
  FaUniversity,
  FaGraduationCap,
} from "react-icons/fa";

import logo from "../assets/sycet-logo.png";

const campusImage =
  "https://www.collegebatch.com/static/clg-gallery/shreeyash-college-of-engineering-technology-aurangabad-281207.webp";

const locations = [
  {
    id: 1,
    name: "Main Entrance",
    category: "Entrance",
    description: "Main entry point of the college campus.",
    icon: <FaMapMarkerAlt />,
  },
  {
    id: 2,
    name: "Computer Department",
    category: "Department",
    description: "Find the Computer Engineering department.",
    icon: <FaLaptop />,
  },
  {
    id: 3,
    name: "Central Library",
    category: "Study Area",
    description: "Books and educational resources.",
    icon: <FaBook />,
  },
  {
    id: 4,
    name: "Computer Laboratory",
    category: "Laboratory",
    description: "Computer practical and laboratory sessions.",
    icon: <FaFlask />,
  },
  {
    id: 5,
    name: "Administrative Office",
    category: "Office",
    description: "College administrative services.",
    icon: <FaBuilding />,
  },
  {
    id: 6,
    name: "Canteen",
    category: "Facility",
    description: "Food and refreshments for students.",
    icon: <FaUtensils />,
  },
  {
    id: 7,
    name: "Parking Area",
    category: "Facility",
    description: "College vehicle parking area.",
    icon: <FaCar />,
  },
  {
    id: 8,
    name: "Seminar Hall",
    category: "Hall",
    description: "Seminars, meetings and college events.",
    icon: <FaGraduationCap />,
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredLocations = locations.filter((location) =>
    `${location.name} ${location.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen bg-[#edf2f8] text-slate-800">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-100 bg-white p-1 shadow-sm">
              <img
                src={logo}
                alt="Shreeyash College Logo"
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <h1 className="text-sm font-extrabold tracking-wide text-slate-900 sm:text-base">
                SHREEYASH PRATISHTHAN
              </h1>
              <p className="mt-1 text-[10px] font-medium text-slate-500 sm:text-xs">
                Campus Navigation System
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-8 lg:flex">
            <Link
              to="/"
              className="text-sm font-semibold text-blue-700"
            >
              Home
            </Link>

            <Link
              to="/map"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
            >
              Campus Map
            </Link>

            <Link
              to="/locations"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
            >
              Locations
            </Link>

            <a
              href="#about"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
            >
              About
            </a>
          </nav>

          {/* LOGIN BUTTON */}
          <Link
            to="/login"
            className="hidden items-center gap-2 rounded-xl bg-[#174ea6] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-[#123e87] sm:flex"
          >
            Login <FaArrowRight size={11} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-slate-700 lg:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-6 py-5 shadow-lg lg:hidden">
            <nav className="flex flex-col gap-5">
              <Link to="/" onClick={closeMenu} className="text-sm font-semibold text-blue-700">
                Home
              </Link>

              <Link to="/map" onClick={closeMenu} className="text-sm font-medium text-slate-600">
                Campus Map
              </Link>

              <Link to="/locations" onClick={closeMenu} className="text-sm font-medium text-slate-600">
                Locations
              </Link>

              <a href="#about" onClick={closeMenu} className="text-sm font-medium text-slate-600">
                About
              </a>

              <Link
                to="/login"
                onClick={closeMenu}
                className="w-fit rounded-xl bg-[#174ea6] px-6 py-3 text-sm font-semibold text-white"
              >
                Login
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="px-3 py-4 sm:px-5 lg:py-7">
        <div
          className="relative mx-auto flex min-h-[570px] max-w-7xl items-center overflow-hidden rounded-3xl bg-cover bg-center shadow-2xl shadow-slate-300/50"
          style={{ backgroundImage: `url("${campusImage}")` }}
        >
          {/* OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071a35]/95 via-[#102e50]/80 to-[#071a35]/35" />

          {/* DECORATIVE CIRCLES */}
          <div className="pointer-events-none absolute -right-24 top-20 h-96 w-96 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -right-10 top-32 h-72 w-72 rounded-full border border-white/15" />

          {/* HERO CONTENT */}
          <div className="relative z-10 w-full px-7 py-20 sm:px-12 lg:px-16">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-blue-100 backdrop-blur-md">
              <FaCompass className="text-sky-300" />
              YOUR SMART CAMPUS COMPANION
            </div>

            <h2 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Explore Your Campus.
              <br />
              Find Your Way.
              <br />
              <span className="text-sky-300">Navigate Easily.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
              Welcome to the Shreeyash Campus Navigation System.
              Discover departments, classrooms, laboratories,
              library and other important college facilities
              with ease.
            </p>

            {/* SEARCH BAR */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                document.getElementById("locations")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="mt-9 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                <FaSearch className="shrink-0 text-slate-400" />

                <input
                  type="text"
                  placeholder="Search departments, library, canteen..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full border-none bg-transparent py-3 text-sm text-slate-600 outline-none placeholder:text-slate-400"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#174ea6] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#123e87]"
              >
                Search <FaArrowRight size={12} />
              </button>
            </form>

            {/* HERO BUTTONS */}
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                to="/map"
                className="flex items-center gap-3 rounded-xl bg-[#174ea6] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-[#123e87]"
              >
                <FaCompass />
                Explore Campus Map
              </Link>

              <Link
                to="/locations"
                className="flex items-center gap-3 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                View Locations <FaArrowRight size={12} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* QUICK ACCESS SECTION */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              QUICK ACCESS
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Explore Campus Facilities
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
              Find important places and facilities available
              within the Shreeyash college campus.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Departments",
                description: "Explore college departments.",
                icon: <FaBuilding />,
              },
              {
                title: "Laboratories",
                description: "Find practical laboratory rooms.",
                icon: <FaLaptop />,
              },
              {
                title: "Library",
                description: "Locate the central library.",
                icon: <FaBook />,
              },
              {
                title: "Canteen",
                description: "Find the campus canteen.",
                icon: <FaUtensils />,
              },
            ].map((item, index) => (
              <Link
                to="/locations"
                key={index}
                className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-700 transition group-hover:bg-[#174ea6] group-hover:text-white">
                  {item.icon}
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-800">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs font-bold text-blue-700">
                  Explore <FaArrowRight />
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* CAMPUS LOCATIONS */}
      <section id="locations" className="bg-white px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                CAMPUS DIRECTORY
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Popular Destinations
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Search and explore important campus locations.
              </p>
            </div>

            <Link
              to="/locations"
              className="flex items-center gap-2 text-sm font-bold text-blue-700 transition hover:gap-3"
            >
              View All Locations <FaArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredLocations.length > 0 ? (
              filteredLocations.map((location) => (
                <div
                  key={location.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-700">
                      {location.icon}
                    </div>

                    <span className="rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-700">
                      {location.category}
                    </span>
                  </div>

                  <h3 className="mt-6 text-base font-bold text-slate-800">
                    {location.name}
                  </h3>

                  <p className="mt-2 min-h-10 text-xs leading-6 text-slate-500">
                    {location.description}
                  </p>

                  <Link
                    to="/map"
                    className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-bold text-blue-700"
                  >
                    <FaMapMarkerAlt />
                    Find on Map
                    <FaArrowRight className="ml-auto transition group-hover:translate-x-1" />
                  </Link>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-2xl bg-slate-50 p-12 text-center">
                <FaSearch className="mx-auto text-3xl text-slate-400" />
                <h3 className="mt-4 font-bold text-slate-700">
                  No locations found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try searching with another name.
                </p>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* ABOUT PROJECT */}
      <section id="about" className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              ABOUT OUR PROJECT
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Making Campus Navigation Simple and Convenient
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-500">
              The Campus Navigation System is designed to help
              new students, existing students, parents, faculty
              and visitors find important places within the
              Shreeyash college campus.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-500">
              Users can explore campus facilities, search for
              departments and view available location information
              through a simple and user-friendly website.
            </p>

            <Link
              to="/map"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#174ea6] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-[#123e87]"
            >
              Explore Campus <FaArrowRight />
            </Link>
          </div>

          <div className="relative">
            <img
              src={campusImage}
              alt="Shreeyash College Campus"
              className="h-[350px] w-full rounded-3xl object-cover shadow-2xl shadow-slate-300/50 sm:h-[430px]"
            />

            <div className="absolute -bottom-5 left-4 flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl sm:-left-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-700">
                <FaRoute />
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  Easy Navigation
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Find your destination
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              SIMPLE PROCESS
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              How It Works
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              Find your destination in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {[
              {
                number: "01",
                title: "Search Location",
                description:
                  "Search for the department, classroom or facility you want to visit.",
                icon: <FaSearch />,
              },
              {
                number: "02",
                title: "Find Destination",
                description:
                  "View the selected destination and its available campus information.",
                icon: <FaMapMarkerAlt />,
              },
              {
                number: "03",
                title: "Navigate Easily",
                description:
                  "Use the available campus map and route information to reach your destination.",
                icon: <FaRoute />,
              },
            ].map((step, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-100 bg-[#f8fafc] p-8 text-center transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#174ea6] text-2xl text-white shadow-lg shadow-blue-900/15">
                  {step.icon}
                </div>

                <p className="mt-6 text-xs font-bold tracking-widest text-blue-600">
                  STEP {step.number}
                </p>

                <h3 className="mt-2 text-lg font-bold text-slate-800">
                  {step.title}
                </h3>

                <p className="mt-3 text-xs leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#071a35] via-[#174ea6] to-[#2563eb] px-6 py-16 text-center shadow-xl sm:px-12">

          <FaUniversity className="mx-auto text-5xl text-sky-300" />

          <h2 className="mt-6 text-3xl font-extrabold text-white sm:text-4xl">
            Ready to Explore Your Campus?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">
            Discover important college locations and make
            your campus experience easier with our navigation system.
          </p>

          <Link
            to="/map"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#174ea6] shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Start Exploring <FaArrowRight />
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#071a35] px-5 pt-14 text-white sm:px-8">

        <div className="mx-auto grid max-w-7xl gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-3">

          {/* FOOTER BRAND */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1">
                <img
                  src={logo}
                  alt="College Logo"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <h3 className="text-sm font-bold tracking-wide">
                  SHREEYASH PRATISHTHAN
                </h3>
                <p className="mt-1 text-xs text-blue-200">
                  Campus Navigation System
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-sm text-xs leading-7 text-slate-400">
              A digital campus navigation system designed
              to help students and visitors discover important
              locations within the college campus.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-5 text-sm font-bold">Quick Links</h3>

            <div className="flex flex-col gap-4 text-xs text-slate-400">
              <Link to="/" className="transition hover:text-white">
                Home
              </Link>

              <Link to="/map" className="transition hover:text-white">
                Campus Map
              </Link>

              <Link to="/locations" className="transition hover:text-white">
                Locations
              </Link>

              <Link to="/login" className="transition hover:text-white">
                Login
              </Link>
            </div>
          </div>

          {/* PROJECT DETAILS */}
          <div>
            <h3 className="mb-5 text-sm font-bold">Project Information</h3>

            <p className="text-xs leading-7 text-slate-400">
              Campus Navigation System of Shreeyash Pratishthan,
              Chhatrapati Sambhajinagar, Maharashtra.
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs text-blue-200">
              <FaMapMarkerAlt />
              Chhatrapati Sambhajinagar
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 py-6 text-center">
          <p className="text-[11px] tracking-wide text-slate-400">
            © 2026 Shreeyash Campus Navigation System. All Rights Reserved.
          </p>
        </div>

      </footer>

    </main>
  );
}
