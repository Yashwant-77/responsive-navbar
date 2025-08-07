import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "../store/authSlice";
import { Link } from "react-router-dom";
import { Menu, CircleUserRound } from "lucide-react";

function Navbar() {
  const isLogin = useSelector((state) => state.auth.status);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="flex items-center justify-between p-4 bg-black text-white">
      {/* Logo */}
      <div className="font-bold text-2xl">
        <Link to="/">E-commerce</Link>
      </div>

      {/* Navigation links - hidden on small screens */}
      <div className="hidden md:block">
        <ul className="flex items-center space-x-10">
          <li className="text-lg cursor-pointer">
            <Link to="/"> Home </Link>
          </li>
          <li className="text-lg cursor-pointer">
            <Link to="/products"> Products </Link>
          </li>
          <li className="text-lg cursor-pointer">
            <Link to="/contact"> Contact </Link>
          </li>
          <li className="text-lg cursor-pointer">
            <Link to="/about"> About </Link>
          </li>
        </ul>
      </div>

      {/* Auth Buttons - hidden on small screens */}
      {isLogin ? (
        <div className="hidden md:flex space-x-3 text-lg items-center">
          <CircleUserRound className="w-7 h-auto cursor-pointer" />
          <button className="bg-white font-semibold text-black rounded-xl px-4 cursor-pointer">
            Logout
          </button>
        </div>
      ) : (
        <div className="hidden md:flex space-x-3 text-lg">
          <button className="bg-white font-semibold text-black rounded-xl px-4 cursor-pointer">
            Login
          </button>
          <button className="bg-white font-semibold text-black rounded-xl px-4 cursor-pointer">
            SignUp
          </button>
        </div>
      )}

      {/* Hamburger Menu Icon - visible only on small screens */}
      <div className="md:hidden relative">
        <Menu
          className="w-10 h-auto cursor-pointer"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        />
        <div
          className={`fixed top-16 left-0 w-full bg-black text-white shadow-lg z-50 flex flex-col transition-transform duration-500 ease-in-out ${
            dropdownOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{ willChange: "transform" }}
        >
          <ul>
            <li className="px-4 py-2 hover:bg-gray-800">
              <Link to="/">Home</Link>
            </li>
            <li className="px-4 py-2 hover:bg-gray-800">
              <Link to="/products">Products</Link>
            </li>
            <li className="px-4 py-2 hover:bg-gray-800">
              <Link to="/contact">Contact</Link>
            </li>
            <li className="px-4 py-2 hover:bg-gray-800">
              <Link to="/about">About</Link>
            </li>
            {isLogin ? (
              <li className="px-4 py-2 hover:bg-gray-800 btn">
                <button className="bg-white font-semibold text-black rounded-xl px-4 py-1 w-25 cursor-pointer">
                  Logout
                </button>
              </li>
            ) : (
              <>
                <li className="px-4 py-2 hover:bg-gray-800">
                  <button className="bg-white font-semibold text-black rounded-xl px-4 py-1 w-25 cursor-pointer">
                    Login
                  </button>
                </li>
                <li className="px-4 py-2 hover:bg-gray-800">
                  <button className="bg-white font-semibold text-black rounded-xl px-4 py-1 w-25 cursor-pointer">
                    SignUp
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
