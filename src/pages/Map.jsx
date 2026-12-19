
import React, { useState } from "react";
import {
  FaMapMarkedAlt,
  FaMapMarkerAlt,
  FaSearch,
  FaBuilding,
  FaBook,
  FaFlask,
  FaLaptop,
  FaUtensils,
  FaCar,
  FaRoute,
  FaLocationArrow,
  FaUniversity,
} from "react-icons/fa";

const campusLocations = [
  {
    id: 1,
    name: "Main Entrance",
    category: "General",
    description: "Main entry point of the campus.",
    icon: <FaUniversity />,
  },
  {
    id: 2,
    name: "Computer Department",
    category: "Academic",
    description: "Computer Engineering department.",
    icon: <FaLaptop />,
  },
  {
    id: 3,
    name: "Library",
    category: "Academic",
    description: "A place for reading and study.",
    icon: <FaBook />,
  },
  {
    id: 4,
    name: "Laboratory",
    category: "Academic",
    description: "Practical learning and laboratory facilities.",
    icon: <FaFlask />,
  },
  {
    id: 5,
    name: "Administrative Office",
    category: "Office",
    description: "Administrative information and student support.",
    icon: <FaBuilding />,
  },
  {
    id: 6,
    name: "Canteen",
    category: "Facilities",
    description: "Campus food and refreshment area.",
    icon: <FaUtensils />,
  },
  {
    id: 7,
    name: "Parking Area",
    category: "Facilities",
    description: "Parking facility for campus visitors.",
    icon: <FaCar />,
  },
];

function Map() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [destination, setDestination] = useState("");

  const categories = ["All", "General", "Academic", "Office", "Facilities"];

  const filteredLocations = campusLocations.filter((location) => {
    const matchesSearch = location.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || location.category === category;

    return matchesSearch && matchesCategory;
  });

  const handleRoute = () => {
    const selected = campusLocations.find(
      (location) => location.id === Number(destination)
    );

    if (selected) {
      setSelectedLocation(selected);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700 px-6 py-14 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-5">
            <div className="bg-white/10 p-4 rounded-xl">
              <FaMapMarkedAlt className="text-3xl" />
            </div>

            <div>
              <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest">
                Campus Navigation System
              </p>
              <h1 className="text-3xl md:text-4xl font-bold mt-1">
                Campus Map
              </h1>
            </div>
          </div>

          <p className="text-blue-100 max-w-2xl leading-7">
            Explore important campus locations and find information about
            different facilities through our digital campus navigation system.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-5 py-10">

        {/* Search and Filter */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-8">
          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm font-semibold text-blue-950 mb-2">
                Search Campus Location
              </label>

              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search department, library, office..."
                  className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-950 mb-2">
                Select Category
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

        {/* Map and Route Panel */}
        <div className="grid lg:grid-cols-3 gap-7">

          {/* Map Area */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

            <div className="flex items-center justify-between p-5 border-b">
              <div>
                <h2 className="text-xl font-bold text-blue-950">
                  Campus Map View
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Campus map visualization area
                </p>
              </div>

              <FaMapMarkedAlt className="text-2xl text-blue-800" />
            </div>

            <div className="relative min-h-[420px] bg-gradient-to-br from-blue-50 via-slate-100 to-blue-100 flex flex-col items-center justify-center p-6">

              <div className="absolute top-5 left-5 bg-white px-4 py-2 rounded-lg shadow text-sm font-semibold text-blue-950">
                <FaLocationArrow className="inline mr-2 text-blue-700" />
                Campus Map
              </div>

              <div className="text-center max-w-md">
                <div className="bg-white w-20 h-20 rounded-2xl shadow-md flex items-center justify-center mx-auto mb-5">
                  <FaMapMarkedAlt className="text-4xl text-blue-800" />
                </div>

                <h3 className="text-2xl font-bold text-blue-950 mb-3">
                  Campus Map Coming Here
                </h3>

                <p className="text-gray-600 leading-7">
                  Add your verified Shreeyash campus map image or map
                  visualization here to display actual campus locations.
                </p>
              </div>

              <div className="absolute bottom-5 right-5 bg-white px-4 py-2 rounded-lg shadow text-xs text-gray-500">
                Map Preview
              </div>
            </div>
          </div>

          {/* Route Selection */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 p-3 rounded-xl">
                <FaRoute className="text-xl text-blue-900" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-blue-950">
                  Find a Location
                </h2>
                <p className="text-sm text-gray-500">
                  Select your destination
                </p>
              </div>
            </div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Destination
            </label>

            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full border border-gray-200 rounded-xl p-3 mb-4 outline-none focus:ring-2 focus:ring-blue-700 bg-white"
            >
              <option value="">Choose a location</option>

              {campusLocations.map((location) => (
                <option key={location.id} value={location.id}>
                  {location.name}
                </option>
              ))}
            </select>

            <button
              onClick={handleRoute}
              disabled={!destination}
              className="w-full bg-blue-900 hover:bg-blue-800 disabled:bg-gray-400 text-white py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2"
            >
              <FaRoute />
              Show Location
            </button>

            {selectedLocation && (
              <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4">
                <p className="text-sm text-blue-700 font-semibold mb-2">
                  Selected Destination
                </p>

                <h3 className="font-bold text-blue-950 text-lg">
                  {selectedLocation.name}
                </h3>

                <p className="text-sm text-gray-600 mt-2">
                  {selectedLocation.description}
                </p>

                <p className="text-xs text-gray-500 mt-3">
                  Category: {selectedLocation.category}
                </p>
              </div>
            )}

            <div className="border-t mt-6 pt-5">
              <h3 className="font-bold text-blue-950 mb-3">
                Map Information
              </h3>

              <div className="space-y-3 text-sm text-gray-600">
                <p className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-blue-700" />
                  Available campus locations
                </p>

                <p className="flex items-center gap-2">
                  <FaSearch className="text-blue-700" />
                  Search and filter facilities
                </p>

                <p className="flex items-center gap-2">
                  <FaRoute className="text-blue-700" />
                  Destination selection
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Location List */}
        <div className="mt-12">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <p className="text-blue-700 font-semibold uppercase tracking-wider text-sm">
                Discover Campus
              </p>

              <h2 className="text-2xl font-bold text-blue-950 mt-1">
                Campus Locations
              </h2>
            </div>

            <p className="text-gray-500 text-sm">
              {filteredLocations.length} locations found
            </p>
          </div>

          {filteredLocations.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {filteredLocations.map((location) => (
                <div
                  key={location.id}
                  className={`bg-white rounded-2xl p-6 border shadow-sm hover:shadow-lg transition ${
                    selectedLocation?.id === location.id
                      ? "border-blue-700"
                      : "border-gray-100"
                  }`}
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="bg-blue-100 text-blue-900 w-12 h-12 rounded-xl flex items-center justify-center text-xl">
                      {location.icon}
                    </div>

                    <span className="text-xs bg-blue-50 text-blue-800 px-3 py-1 rounded-full font-semibold">
                      {location.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-blue-950 mb-2">
                    {location.name}
                  </h3>

                  <p className="text-gray-600 text-sm leading-6 mb-5">
                    {location.description}
                  </p>

                  <button
                    onClick={() => {
                      setSelectedLocation(location);
                      setDestination(String(location.id));
                    }}
                    className="text-blue-800 font-semibold text-sm hover:text-blue-950 flex items-center gap-2"
                  >
                    View Details <FaMapMarkerAlt />
                  </button>
                </div>
              ))}

            </div>
          ) : (
            <div className="bg-white rounded-xl p-10 text-center border border-gray-100">
              <FaSearch className="text-3xl text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-blue-950">
                No Locations Found
              </h3>
              <p className="text-gray-500 mt-2">
                Try another search term or category.
              </p>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}

export default Map;
