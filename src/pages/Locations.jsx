
import React, { useState } from "react";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaBuilding,
  FaBook,
  FaFlask,
  FaLaptop,
  FaUtensils,
  FaCar,
  FaUniversity,
  FaArrowRight,
  FaMapMarkedAlt,
  FaGraduationCap,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const locationsData = [
  {
    id: 1,
    name: "Main Entrance",
    category: "General",
    description:
      "The main entrance provides access to the college campus for students, faculty, parents, and visitors.",
    icon: <FaUniversity />,
  },
  {
    id: 2,
    name: "Computer Department",
    category: "Academic",
    description:
      "The Computer Engineering department provides facilities for computer engineering education and learning.",
    icon: <FaLaptop />,
  },
  {
    id: 3,
    name: "Library",
    category: "Academic",
    description:
      "The library provides books and a study environment for students.",
    icon: <FaBook />,
  },
  {
    id: 4,
    name: "Laboratory",
    category: "Academic",
    description:
      "Laboratories provide facilities for practical learning and technical activities.",
    icon: <FaFlask />,
  },
  {
    id: 5,
    name: "Administrative Office",
    category: "Office",
    description:
      "The administrative office handles important college-related administrative activities.",
    icon: <FaBuilding />,
  },
  {
    id: 6,
    name: "Principal Office",
    category: "Office",
    description:
      "The principal office is associated with college administration and academic management.",
    icon: <FaBuilding />,
  },
  {
    id: 7,
    name: "Canteen",
    category: "Facilities",
    description:
      "The canteen provides food and refreshments for students and staff.",
    icon: <FaUtensils />,
  },
  {
    id: 8,
    name: "Parking Area",
    category: "Facilities",
    description:
      "The parking area is intended for vehicles belonging to students, staff, and visitors.",
    icon: <FaCar />,
  },
];

function Locations() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState(null);

  const categories = [
    "All",
    "General",
    "Academic",
    "Office",
    "Facilities",
  ];

  const filteredLocations = locationsData.filter((location) => {
    const matchesSearch =
      location.name.toLowerCase().includes(search.toLowerCase()) ||
      location.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || location.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="flex items-center gap-4 mb-5">
            <div className="bg-white/10 p-4 rounded-xl">
              <FaMapMarkerAlt className="text-3xl" />
            </div>

            <div>
              <p className="text-blue-200 uppercase tracking-widest text-sm font-semibold">
                Campus Navigation System
              </p>

              <h1 className="text-3xl md:text-5xl font-bold mt-2">
                Campus Locations
              </h1>
            </div>
          </div>

          <p className="text-blue-100 max-w-2xl leading-7">
            Discover important places and facilities of Shreeyash Campus.
            Find departments, offices, laboratories, and other campus locations
            in one place.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/map"
              className="bg-white text-blue-950 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition flex items-center gap-2"
            >
              <FaMapMarkedAlt />
              View Campus Map
            </Link>
          </div>

        </div>
      </section>

      {/* Main Section */}
      <section className="max-w-7xl mx-auto px-5 py-12">

        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-10">

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block text-sm font-semibold text-blue-950 mb-2">
                Search Location
              </label>

              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                  type="text"
                  placeholder="Search department, library, office..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-950 mb-2">
                Filter by Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-gray-200 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-blue-700 bg-white"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

          </div>

        </div>

        {/* Location Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">

          <div>
            <p className="text-blue-700 font-semibold uppercase tracking-wider text-sm">
              Explore Campus
            </p>

            <h2 className="text-3xl font-bold text-blue-950 mt-1">
              Available Locations
            </h2>
          </div>

          <div className="bg-blue-100 text-blue-900 px-4 py-2 rounded-lg font-semibold text-sm">
            {filteredLocations.length} Locations Found
          </div>

        </div>

        {/* Location Cards */}
        {filteredLocations.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {filteredLocations.map((location) => (
              <div
                key={location.id}
                className={`bg-white rounded-2xl p-6 border shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 ${
                  selectedLocation?.id === location.id
                    ? "border-blue-700 ring-2 ring-blue-100"
                    : "border-gray-100"
                }`}
              >

                <div className="flex items-center justify-between mb-6">

                  <div className="bg-blue-100 text-blue-900 w-14 h-14 rounded-xl flex items-center justify-center text-2xl">
                    {location.icon}
                  </div>

                  <span className="bg-blue-50 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                    {location.category}
                  </span>

                </div>

                <h3 className="text-xl font-bold text-blue-950 mb-3">
                  {location.name}
                </h3>

                <p className="text-gray-600 text-sm leading-7 min-h-[72px]">
                  {location.description}
                </p>

                <div className="border-t border-gray-100 mt-5 pt-5 flex items-center justify-between">

                  <button
                    onClick={() => setSelectedLocation(location)}
                    className="text-blue-800 font-semibold text-sm hover:text-blue-950 flex items-center gap-2"
                  >
                    View Details <FaArrowRight />
                  </button>

                  <FaMapMarkerAlt className="text-blue-700 text-lg" />

                </div>

              </div>
            ))}

          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <FaSearch className="text-4xl text-gray-300 mx-auto mb-4" />

            <h3 className="text-xl font-bold text-blue-950">
              No Locations Found
            </h3>

            <p className="text-gray-500 mt-2">
              Try searching with another name or selecting a different category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-5 bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Selected Location Details */}
        {selectedLocation && (
          <div className="mt-10 bg-white rounded-2xl border border-blue-100 shadow-md p-7">

            <div className="flex items-center justify-between flex-wrap gap-4 mb-5">

              <div>
                <p className="text-blue-700 text-sm font-semibold uppercase tracking-wider">
                  Location Information
                </p>

                <h2 className="text-2xl font-bold text-blue-950 mt-2">
                  {selectedLocation.name}
                </h2>
              </div>

              <button
                onClick={() => setSelectedLocation(null)}
                className="text-gray-500 hover:text-red-600 font-semibold"
              >
                Close
              </button>

            </div>

            <p className="text-gray-600 leading-7">
              {selectedLocation.description}
            </p>

            <p className="mt-4 text-sm text-gray-500">
              Category:{" "}
              <span className="font-semibold text-blue-900">
                {selectedLocation.category}
              </span>
            </p>

            <Link
              to="/map"
              className="inline-flex items-center gap-2 mt-6 bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              <FaMapMarkedAlt />
              Open Campus Map
            </Link>

          </div>
        )}

      </section>

      {/* Bottom CTA */}
      <section className="bg-blue-950 py-14 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <FaGraduationCap className="text-4xl text-blue-200 mx-auto mb-5" />

          <h2 className="text-3xl font-bold text-white mb-4">
            Explore Your Campus Easily
          </h2>

          <p className="text-blue-200 mb-7 leading-7">
            Use the campus map to explore locations and access campus information.
          </p>

          <Link
            to="/map"
            className="inline-flex items-center gap-2 bg-white text-blue-950 px-7 py-3 rounded-lg font-bold hover:bg-blue-100 transition"
          >
            Explore Map <FaArrowRight />
          </Link>

        </div>
      </section>

    </div>
  );
}

export default Locations;
