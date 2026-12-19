
import React from "react";
import { Link } from "react-router-dom";
import {
  FaUniversity,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaHome,
  FaMapMarkedAlt,
  FaInfoCircle,
  FaBook,
  FaLaptop,
  FaBuilding,
  FaArrowRight,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-950 text-white">

      {/* MAIN FOOTER */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">

        {/* COLLEGE INFORMATION */}
        <div>
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-700 p-3">
              <FaUniversity size={26} />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Shreeyash Campus
              </h2>
              <p className="text-xs text-blue-200">
                Campus Navigation System
              </p>
            </div>
          </div>

          <p className="text-sm leading-7 text-blue-100">
            Explore the Shreeyash campus with ease. Find important
            departments, classrooms, laboratories and facilities
            through our campus navigation system.
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-900 text-white transition hover:bg-blue-600"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/sycetadmin/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-900 text-white transition hover:bg-blue-600"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-900 text-white transition hover:bg-blue-600"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            Quick Links
          </h3>

          <div className="mb-6 h-1 w-12 rounded-full bg-blue-500"></div>

          <ul className="space-y-4 text-sm text-blue-100">
            <li>
              <Link to="/" className="flex items-center gap-3 transition hover:translate-x-1 hover:text-blue-300">
                <FaHome /> Home
              </Link>
            </li>

            <li>
              <Link to="/map" className="flex items-center gap-3 transition hover:translate-x-1 hover:text-blue-300">
                <FaMapMarkedAlt /> Campus Map
              </Link>
            </li>

            <li>
              <Link to="/locations" className="flex items-center gap-3 transition hover:translate-x-1 hover:text-blue-300">
                <FaMapMarkerAlt /> Locations
              </Link>
            </li>

            <li>
              <Link to="/about" className="flex items-center gap-3 transition hover:translate-x-1 hover:text-blue-300">
                <FaInfoCircle /> About Project
              </Link>
            </li>

            <li>
              <Link to="/login" className="flex items-center gap-3 transition hover:translate-x-1 hover:text-blue-300">
                <FaArrowRight /> Login
              </Link>
            </li>
          </ul>
        </div>

        {/* CAMPUS FACILITIES */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            Campus Facilities
          </h3>

          <div className="mb-6 h-1 w-12 rounded-full bg-blue-500"></div>

          <ul className="space-y-4 text-sm text-blue-100">
            <li className="flex items-center gap-3">
              <FaLaptop /> Computer Department
            </li>

            <li className="flex items-center gap-3">
              <FaBook /> Central Library
            </li>

            <li className="flex items-center gap-3">
              <FaBuilding /> Administrative Office
            </li>

            <li className="flex items-center gap-3">
              <FaMapMarkerAlt /> Main Entrance
            </li>
          </ul>
        </div>

        {/* CONTACT INFORMATION */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            Contact Information
          </h3>

          <div className="mb-6 h-1 w-12 rounded-full bg-blue-500"></div>

          <ul className="space-y-5 text-sm text-blue-100">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-blue-300" />
              <span>
                Shreeyash Pratishthan,
                <br />
                Chhatrapati Sambhajinagar,
                Maharashtra, India.
              </span>
            </li>

            <li className="flex items-center gap-3">
              <FaEnvelope className="shrink-0 text-blue-300" />
              <span>College email address</span>
            </li>

            <li className="flex items-center gap-3">
              <FaPhoneAlt className="shrink-0 text-blue-300" />
              <span>College contact number</span>
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="border-t border-blue-800 bg-blue-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center md:flex-row lg:px-10">

          <p className="text-sm text-blue-200">
            © {new Date().getFullYear()} Shreeyash Campus Navigation System.
            All Rights Reserved.
          </p>

          <p className="text-sm text-blue-300">
            Designed for Easy Campus Navigation
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
