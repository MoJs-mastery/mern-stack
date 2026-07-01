import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-700 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-lg">
      <div className="mx-auto max-w-7xl px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold tracking-wide">
           <Link to="/" className="text-white hover:text-blue-400 transition">ProStore</Link>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="text-gray-300 transition duration-300 hover:text-white hover:underline"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-gray-300 transition duration-300 hover:text-white hover:underline"
            >
              About
            </Link>
            <Link
              to="/admin"
              className="text-gray-300 transition duration-300 hover:text-white hover:underline"
            >
              Admin
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-gray-600 p-2 text-gray-200 transition hover:bg-gray-700"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isOpen && (
          <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-gray-700 bg-gray-900/95 p-4 md:hidden">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-2 text-gray-300 transition hover:bg-gray-800 hover:text-white"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-2 text-gray-300 transition hover:bg-gray-800 hover:text-white"
            >
              About
            </Link>
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-2 text-gray-300 transition hover:bg-gray-800 hover:text-white"
            >
              Admin
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar  
