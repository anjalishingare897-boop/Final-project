
import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaEnvelope,
  FaLock,
  FaArrowRight,
  FaGraduationCap
} from 'react-icons/fa'
import logo from '../assets/sycet-logo.png'

const Login = () => {
  const inputStyle =
    "w-full min-w-0 min-h-12 pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 outline-none transition-all duration-200 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"

  const labelStyle =
    "block text-sm font-semibold text-slate-700 mb-2"

  const iconStyle =
    "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none"

  const handleSubmit = (event) => {
    event.preventDefault()

    // Connect your backend login API here.
    alert('Login form submitted. Connect your backend to authenticate the user.')
  }

  const handleForgotPassword = () => {
    // Connect this to your password-reset page or workflow.
    alert('Please connect your password-reset functionality.')
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center p-3 sm:p-5 lg:p-8">

      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 -left-32 w-72 h-72 sm:w-80 sm:h-80 bg-blue-500/20 rounded-full blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-32 -right-32 w-80 h-80 sm:w-96 sm:h-96 bg-indigo-500/20 rounded-full blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-72 sm:h-72 bg-cyan-500/10 rounded-full blur-3xl"
      />

      {/* Main login card */}
      <section
        aria-labelledby="login-title"
        className="relative w-full max-w-5xl bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* LEFT PARTITION */}
          <aside className="hidden md:flex relative items-center justify-center px-6 py-10 lg:px-12 lg:py-12 bg-gradient-to-br from-blue-700/90 to-indigo-900/90 text-white overflow-hidden">

            {/* Decorative circles */}
            <div
              aria-hidden="true"
              className="absolute -top-20 -left-20 w-52 h-52 border border-white/10 rounded-full"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-20 w-64 h-64 border border-white/10 rounded-full"
            />

            {/* Centered branding */}
            <div className="relative z-10 w-full max-w-md text-center">

              {/* College logo */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 lg:w-32 lg:h-32 bg-white rounded-2xl lg:rounded-3xl p-3 lg:p-4 shadow-2xl flex items-center justify-center">
                  <img
                    src={logo}
                    alt="Shreeyash College logo"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <p className="text-blue-200 text-xs lg:text-sm font-semibold uppercase tracking-[0.2em]">
                Shreeyash Pratishthan
              </p>

              <h1 className="text-2xl lg:text-4xl font-bold leading-tight mt-3">
                Campus Navigation
                <span className="block text-cyan-300">
                  System
                </span>
              </h1>

              <p className="text-blue-100/80 text-sm lg:text-base mt-5 leading-relaxed max-w-sm mx-auto">
                Find classrooms, laboratories, offices and other important
                locations across the campus with ease.
              </p>

              {/* Features */}
              <div className="flex flex-wrap justify-center gap-2 lg:gap-3 mt-7">
                <span className="px-3 py-2 rounded-full bg-white/10 border border-white/10 text-xs">
                  📍 Smart Navigation
                </span>

                <span className="px-3 py-2 rounded-full bg-white/10 border border-white/10 text-xs">
                  🗺️ Campus Map
                </span>

                <span className="px-3 py-2 rounded-full bg-white/10 border border-white/10 text-xs">
                  🏫 Explore Campus
                </span>
              </div>
            </div>
          </aside>

          {/* RIGHT PARTITION */}
          <div className="bg-white flex items-center justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-10">

            <div className="w-full max-w-md mx-auto">

              {/* Mobile logo */}
              <div className="flex md:hidden justify-center mb-5">
                <div className="w-16 h-16 bg-white border border-slate-200 rounded-xl p-2 shadow-sm">
                  <img
                    src={logo}
                    alt="Shreeyash College logo"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Heading */}
              <header className="mb-7 text-center">

                <p className="text-xs sm:text-sm font-bold tracking-widest text-blue-600 mb-2">
                  WELCOME BACK
                </p>

                <h2
                  id="login-title"
                  className="text-2xl sm:text-3xl font-bold text-slate-900"
                >
                  Sign in to continue
                </h2>

                <p className="text-sm text-slate-500 mt-2">
                  Access your Campus Navigation account
                </p>
              </header>

              {/* Login form */}
              <form
                className="space-y-5"
                onSubmit={handleSubmit}
              >

                {/* Email or Student ID */}
                <div>
                  <label htmlFor="loginId" className={labelStyle}>
                    Email / Student ID
                  </label>

                  <div className="relative">
                    <FaEnvelope
                      aria-hidden="true"
                      className={iconStyle}
                    />

                    <input
                      id="loginId"
                      name="loginId"
                      type="text"
                      placeholder="Enter email or student ID"
                      autoComplete="username"
                      required
                      maxLength={254}
                      className={inputStyle}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-2">

                    <label htmlFor="password" className="text-sm font-semibold text-slate-700">
                      Password
                    </label>

                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <div className="relative">
                    <FaLock
                      aria-hidden="true"
                      className={iconStyle}
                    />

                    <input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                      className={inputStyle}
                    />
                  </div>
                </div>

                {/* Remember me */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="remember"
                    name="remember"
                    className="w-4 h-4 shrink-0 accent-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  />

                  <label
                    htmlFor="remember"
                    className="text-sm text-slate-600 cursor-pointer"
                  >
                    Remember me
                  </label>
                </div>

                {/* Sign in button */}
                <button
                  type="submit"
                  className="group w-full min-h-12 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm sm:text-base font-semibold shadow-lg shadow-blue-600/25 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-3"
                >
                  Sign In

                  <FaArrowRight
                    aria-hidden="true"
                    className="text-sm group-hover:translate-x-1 transition-transform"
                  />
                </button>

              </form>

              {/* Create account */}
              <div className="text-center mt-6">
                <p className="text-sm text-slate-500">
                  Don't have an account?

                  <Link
                    to="/register"
                    className="ml-1 font-semibold text-blue-600 hover:text-indigo-600 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
                  >
                    Create Account
                  </Link>
                </p>
              </div>

              {/* Footer */}
              <p className="text-center text-xs text-slate-400 mt-6">
                © 2026 Campus Navigation System
              </p>

            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Login
