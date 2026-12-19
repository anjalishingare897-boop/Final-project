
import React from "react";
import {
  FaUniversity,
  FaMapMarkedAlt,
  FaSearchLocation,
  FaUsers,
  FaBullseye,
  FaEye,
  FaCompass,
  FaGraduationCap,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center mb-5">
            <div className="bg-white/10 p-5 rounded-2xl">
              <FaUniversity className="text-5xl text-white" />
            </div>
          </div>

          <p className="text-blue-200 font-semibold uppercase tracking-widest mb-3">
            Campus Navigation System
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Our Project
          </h1>

          <p className="text-blue-100 text-lg max-w-3xl mx-auto leading-relaxed">
            Making campus exploration easier with a digital guide that helps
            students, parents, visitors, and faculty find important places
            across the campus.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-blue-700 font-semibold mb-3 uppercase tracking-wider">
              Who We Are
            </p>

            <h2 className="text-3xl font-bold text-blue-950 mb-6">
              Campus Navigation System of Shreeyash Campus
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              The Campus Navigation System is a web-based project designed
              to help users explore Shreeyash Campus and locate important
              facilities easily.
            </p>

            <p className="text-gray-600 leading-8 mb-5">
              Users can explore campus locations, view available information,
              and access a digital campus map. The system aims to reduce
              confusion for people who are unfamiliar with the campus layout.
            </p>

            <p className="text-gray-600 leading-8">
              This project provides a simple and user-friendly platform
              for discovering different departments, classrooms, laboratories,
              the library, offices, and other campus facilities.
            </p>

            <Link
              to="/map"
              className="inline-flex items-center gap-2 mt-7 bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Explore Campus Map <FaArrowRight />
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 border border-blue-100">
            <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              <FaMapMarkedAlt className="text-3xl text-blue-900" />
            </div>

            <h3 className="text-2xl font-bold text-blue-950 mb-4">
              Explore Your Campus
            </h3>

            <p className="text-gray-600 leading-7">
              Find important campus locations through an organized digital
              interface. The system is designed to make campus information
              easier to access and understand.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3 text-gray-700">
                <FaSearchLocation className="text-blue-700 text-xl" />
                <span>Easy location discovery</span>
              </div>

              <div className="flex items-center gap-3 text-gray-700">
                <FaCompass className="text-blue-700 text-xl" />
                <span>Campus map visualization</span>
              </div>

              <div className="flex items-center gap-3 text-gray-700">
                <FaGraduationCap className="text-blue-700 text-xl" />
                <span>Student-friendly interface</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-blue-700 font-semibold uppercase tracking-wider mb-3">
              Our Purpose
            </p>
            <h2 className="text-3xl font-bold text-blue-950">
              Mission & Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-slate-50 border border-blue-100 rounded-2xl p-8 hover:shadow-lg transition">
              <div className="bg-blue-900 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <FaBullseye className="text-2xl text-white" />
              </div>

              <h3 className="text-2xl font-bold text-blue-950 mb-4">
                Our Mission
              </h3>

              <p className="text-gray-600 leading-8">
                To develop a simple and accessible digital platform that
                helps users find campus facilities and navigate the
                college environment more conveniently.
              </p>
            </div>

            <div className="bg-slate-50 border border-blue-100 rounded-2xl p-8 hover:shadow-lg transition">
              <div className="bg-blue-900 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <FaEye className="text-2xl text-white" />
              </div>

              <h3 className="text-2xl font-bold text-blue-950 mb-4">
                Our Vision
              </h3>

              <p className="text-gray-600 leading-8">
                To make campus exploration more organized and convenient
                by providing digital campus information and easy access
                to important locations.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <div className="text-center mb-12">
          <p className="text-blue-700 font-semibold uppercase tracking-wider mb-3">
            What We Provide
          </p>

          <h2 className="text-3xl font-bold text-blue-950">
            Project Features
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {[
            {
              icon: <FaMapMarkedAlt />,
              title: "Campus Map",
              desc: "View the campus map and understand the arrangement of important places.",
            },
            {
              icon: <FaSearchLocation />,
              title: "Location Discovery",
              desc: "Find important departments, classrooms, offices, and facilities.",
            },
            {
              icon: <FaCompass />,
              title: "Route Guidance",
              desc: "View available route guidance to help reach selected destinations.",
            },
            {
              icon: <FaUsers />,
              title: "User-Friendly Design",
              desc: "A simple interface designed for students, parents, and visitors.",
            },
            {
              icon: <FaUniversity />,
              title: "Campus Information",
              desc: "Access organized information about important campus locations.",
            },
            {
              icon: <FaGraduationCap />,
              title: "Student Support",
              desc: "Help new students become familiar with the college campus.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-7 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <div className="bg-blue-100 text-blue-900 w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-blue-950 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Team Section */}
      <section className="bg-blue-950 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <div className="flex justify-center mb-5">
            <div className="bg-white/10 p-4 rounded-xl">
              <FaUsers className="text-3xl text-white" />
            </div>
          </div>

          <p className="text-blue-200 font-semibold uppercase tracking-wider mb-3">
            Our Team
          </p>

          <h2 className="text-3xl font-bold text-white mb-4">
            Meet Our Project Team
          </h2>

          <p className="text-blue-200 max-w-2xl mx-auto mb-10">
            This project is developed as part of our Diploma in Computer
            Engineering.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

            {[
              "Anjali Shingare",
              "Tejaswini Mahale",
              "Rutuja Salunke",
              "Swati Varne",
            ].map((name, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="bg-blue-100 text-blue-900 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaGraduationCap className="text-2xl" />
                </div>

                <h3 className="font-bold text-blue-950">
                  {name}
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Project Team Member
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-6 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-3xl font-bold text-blue-950 mb-4">
            Explore Shreeyash Campus
          </h2>

          <p className="text-gray-600 mb-8 leading-7">
            Discover campus locations and access useful campus information
            through our navigation system.
          </p>

          <Link
            to="/locations"
            className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Explore Locations <FaArrowRight />
          </Link>

        </div>
      </section>

    </div>
  );
}

export default About;
