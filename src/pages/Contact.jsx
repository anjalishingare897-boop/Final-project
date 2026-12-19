
import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaUniversity,
  FaPaperPlane,
  FaUser,
  FaCommentDots,
  FaClock,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend demonstration only. Connect a backend or email
    // service to actually deliver contact messages.
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">

          <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <FaEnvelope className="text-3xl" />
          </div>

          <p className="text-blue-200 uppercase tracking-widest text-sm font-semibold mb-3">
            Campus Navigation System
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Contact Us
          </h1>

          <p className="text-blue-100 max-w-2xl mx-auto leading-7">
            Have questions or need assistance? Contact us for information
            about the Campus Navigation System.
          </p>

        </div>
      </section>

      {/* Contact Content */}
      <section className="max-w-7xl mx-auto px-5 py-14">

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Contact Information */}
          <div className="bg-blue-950 text-white rounded-2xl p-8 shadow-lg">

            <h2 className="text-2xl font-bold mb-3">
              Get in Touch
            </h2>

            <p className="text-blue-200 leading-7 mb-9">
              We welcome your questions, suggestions, and feedback about
              our campus navigation project.
            </p>

            <div className="space-y-7">

              <div className="flex gap-4 items-start">
                <div className="bg-white/10 p-3 rounded-xl">
                  <FaUniversity className="text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold mb-1">College</h3>
                  <p className="text-blue-200 text-sm leading-6">
                    Shreeyash Pratishthan
                    <br />
                    Chhatrapati Sambhajinagar
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-white/10 p-3 rounded-xl">
                  <FaMapMarkerAlt className="text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold mb-1">Location</h3>
                  <p className="text-blue-200 text-sm">
                    Chhatrapati Sambhajinagar, Maharashtra
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-white/10 p-3 rounded-xl">
                  <FaCommentDots className="text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold mb-1">Project Support</h3>
                  <p className="text-blue-200 text-sm leading-6">
                    For questions and feedback about campus locations
                    and navigation.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-white/10 p-3 rounded-xl">
                  <FaClock className="text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold mb-1">Availability</h3>
                  <p className="text-blue-200 text-sm">
                    Contact the college during its official working hours.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-7 md:p-10">

            <p className="text-blue-700 uppercase tracking-wider text-sm font-semibold mb-2">
              Send a Message
            </p>

            <h2 className="text-3xl font-bold text-blue-950 mb-3">
              We'd Love to Hear From You
            </h2>

            <p className="text-gray-500 mb-8">
              Fill out the form below with your details and message.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>

                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>

                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                </div>

              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter message subject"
                  required
                  className="w-full border border-gray-200 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  required
                  className="w-full border border-gray-200 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-blue-700 resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-xl font-semibold flex items-center justify-center gap-3 transition"
              >
                Send Message <FaPaperPlane />
              </button>

              {submitted && (
                <p className="text-green-700 bg-green-50 border border-green-200 rounded-lg p-4 text-sm">
                  Your message has been submitted in this demo. Actual
                  delivery requires backend or email-service integration.
                </p>
              )}

            </form>
          </div>

        </div>
      </section>

      {/* Bottom Section */}
      <section className="bg-blue-50 py-14 px-6">
        <div className="max-w-4xl mx-auto text-center">

          <FaUniversity className="text-4xl text-blue-800 mx-auto mb-5" />

          <h2 className="text-3xl font-bold text-blue-950 mb-4">
            Campus Navigation System
          </h2>

          <p className="text-gray-600 leading-7">
            Making campus exploration easier through a simple and
            user-friendly digital platform.
          </p>

        </div>
      </section>

    </div>
  );
}

export default Contact;
