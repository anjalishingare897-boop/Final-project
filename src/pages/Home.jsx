
import React from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaCompass,
  FaBuilding,
  FaBook,
  FaFlask,
  FaLaptop,
  FaUtensils,
  FaCar,
  FaGraduationCap,
  FaArrowRight,
  FaRoute,
  FaUniversity,
} from "react-icons/fa";

const campusImage =
  "https://www.collegebatch.com/static/clg-gallery/shreeyash-college-of-engineering-technology-aurangabad-281207.webp";

const destinations = [
  {
    name: "Main Entrance",
    category: "Entrance",
    icon: <FaMapMarkerAlt />,
    description: "Starting point of the college campus.",
  },
  {
    name: "Computer Department",
    category: "Department",
    icon: <FaLaptop />,
    description: "Computer Engineering department.",
  },
  {
    name: "Central Library",
    category: "Study",
    icon: <FaBook />,
    description: "Books and study resources for students.",
  },
  {
    name: "Computer Laboratory",
    category: "Laboratory",
    icon: <FaFlask />,
    description: "Computer laboratory for practical sessions.",
  },
  {
    name: "Administrative Office",
    category: "Office",
    icon: <FaBuilding />,
    description: "College administrative services.",
  },
  {
    name: "Canteen",
    category: "Facility",
    icon: <FaUtensils />,
    description: "Food and refreshments for students.",
  },
  {
    name: "Parking Area",
    category: "Facility",
    icon: <FaCar />,
    description: "Campus vehicle parking area.",
  },
  {
    name: "Seminar Hall",
    category: "Hall",
    icon: <FaGraduationCap />,
    description: "Seminars and college events.",
  },
];

function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-gray-800">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-blue-950">

        <img
          src={campusImage}
          alt="Shreeyash College Campus"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-950/80 to-blue-950/40"></div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 lg:px-10">

          <div className="max-w-3xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm">
              <FaMapMarkerAlt className="text-blue-300" />
              Shreeyash Pratishthan, Chhatrapati Sambhajinagar
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Explore Your{" "}
              <span className="text-blue-300">Campus</span>
              <br />
              Find Your Way Easily
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-200 sm:text-lg">
              Welcome to the Campus Navigation System. Find classrooms,
              departments, laboratories, offices and other important
              locations on your college campus.
            </p>

            {/* SMALL INFORMATION BOX */}
            <div className="mt-9 flex max-w-md items-center gap-4 rounded-xl border border-white/20 bg-white/10 p-4 text-white shadow-xl backdrop-blur-md">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-2xl">
                <FaCompass />
              </div>

              <div>
                <h3 className="font-bold">
                  Your Campus, One Digital Guide
                </h3>
                <p className="mt-1 text-sm text-blue-100">
                  Discover places and explore your college with ease.
                </p>
              </div>
            </div>

            {/* HERO BUTTONS */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">

              <Link
                to="/map"
                className="flex items-center justify-center gap-3 rounded-lg bg-blue-700 px-7 py-4 font-semibold text-white transition hover:bg-blue-800"
              >
                <FaCompass />
                Explore Campus Map
              </Link>

              <Link
                to="/locations"
                className="flex items-center justify-center gap-3 rounded-lg border border-white px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-blue-900"
              >
                View Locations <FaArrowRight />
              </Link>

            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACCESS */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">

          <div className="mb-12 text-center">
            <span className="font-bold tracking-widest text-blue-700">
              QUICK ACCESS
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Find Important Places
            </h2>

            <p className="mt-4 text-gray-600">
              Access important campus facilities in just a few clicks.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((place) => (
              <Link
                to="/locations"
                key={place.name}
                className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl text-blue-800 transition group-hover:bg-blue-800 group-hover:text-white">
                  {place.icon}
                </div>

                <h3 className="text-lg font-bold text-gray-900">
                  {place.name}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {place.category}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-800">
                  Explore <FaArrowRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section
        id="destinations"
        className="bg-white py-20"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-10">

          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <span className="font-bold tracking-widest text-blue-700">
                CAMPUS DIRECTORY
              </span>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                Popular Destinations
              </h2>

              <p className="mt-4 text-gray-600">
                Search and explore important places around the campus.
              </p>
            </div>

            <Link
              to="/locations"
              className="inline-flex items-center gap-2 font-semibold text-blue-800 hover:text-blue-950"
            >
              View All Locations <FaArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {destinations.map((place) => (
              <div
                key={place.name}
                className="rounded-xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
              >
                <div className="mb-5 flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-800">
                    {place.icon}
                  </div>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                    {place.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900">
                  {place.name}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-600">
                  {place.description}
                </p>

                <Link
                  to="/map"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-800 hover:text-blue-950"
                >
                  <FaMapMarkerAlt />
                  Find on Map
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-gray-50 py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-10">

          <div>
            <span className="font-bold tracking-widest text-blue-700">
              ABOUT OUR PROJECT
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
              Making Campus Navigation Simple and Convenient
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              The Campus Navigation System is designed to help new
              students, existing students, parents, faculty and visitors
              discover important places within the Shreeyash campus.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Users can search for campus facilities, explore location
              information and use the campus map to understand where
              different places are situated.
            </p>

            <Link
              to="/map"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-blue-800 px-7 py-4 font-semibold text-white transition hover:bg-blue-900"
            >
              Explore Navigation <FaArrowRight />
            </Link>
          </div>

          <div className="relative">
            <img
              src={campusImage}
              alt="Shreeyash College Campus"
              className="h-80 w-full rounded-2xl object-cover shadow-xl md:h-96"
            />

            <div className="absolute -bottom-6 left-5 flex items-center gap-4 rounded-xl bg-white p-5 shadow-xl md:left-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-800 text-2xl text-white">
                <FaRoute />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  Easy Navigation
                </h3>
                <p className="text-sm text-gray-500">
                  Find your destination
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">

          <div className="mb-14 text-center">
            <span className="font-bold tracking-widest text-blue-700">
              SIMPLE PROCESS
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              How It Works
            </h2>

            <p className="mt-4 text-gray-600">
              Find your destination in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

            <div className="rounded-xl border border-gray-100 bg-gray-50 p-8 text-center transition hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-800 text-2xl text-white">
                <FaSearch />
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900">
                01. Search
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Search for the department, classroom or facility
                you want to visit.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 bg-gray-50 p-8 text-center transition hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-800 text-2xl text-white">
                <FaMapMarkerAlt />
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900">
                02. Find Location
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                View the selected destination and its available
                campus information.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 bg-gray-50 p-8 text-center transition hover:shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-800 text-2xl text-white">
                <FaRoute />
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900">
                03. Navigate
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Follow the route information provided by the
                campus navigation map.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-gradient-to-r from-blue-950 to-blue-700 px-5 py-20 text-center">

        <FaUniversity className="mx-auto text-5xl text-blue-200" />

        <h2 className="mt-6 text-3xl font-bold text-white md:text-4xl">
          Ready to Explore Your Campus?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
          Discover important campus locations and make your
          college experience easier.
        </p>

        <Link
          to="/map"
          className="mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-8 py-4 font-bold text-blue-900 transition hover:bg-blue-100"
        >
          Start Exploring <FaArrowRight />
        </Link>
      </section>

    </div>
  );
}

export default Home;
