import React from 'react';
import { Link } from 'react-router-dom'; // ✅ use react-router-dom
import { FaBucket } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux';

const Navbar = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="w-24">
          <img
            src="/images/logo.png"
            alt="logo"
            className="w-full object-contain hover:cursor-pointer"
          />
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex gap-10 text-lg font-medium text-gray-700">
          <Link to="/" className="hover:text-green-600 transition">Home</Link>
          <Link to="/mega_menu" className="hover:text-green-600 transition">Mega Menu</Link>
          <Link to="/aboutus" className="hover:text-green-600 transition">About Us</Link>
          <Link to="/contactus" className="hover:text-green-600 transition">Contact Us</Link>
        </nav>

        {/* Right Actions: Login/Dashboard & Cart */}
        <div className="flex items-center gap-4">
          {
            user ? (
              <Link
                to="/dashboard"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Login
              </Link>
            )
          }

          {/* Cart Icon */}
          <Link
            to={user ? "/cart" : "/login"}
            className="ml-2 text-green-700 hover:text-green-900 transition"
            title={user ? "View Cart" : "Login to access cart"}
          >
            <FaBucket size={28} />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
