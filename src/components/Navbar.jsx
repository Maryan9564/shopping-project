import { NavLink } from "react-router-dom";
import { FaShoppingCart, FaUserCircle, FaStore } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <FaStore className="text-3xl text-purple-500" />

          <h1 className="text-3xl font-bold text-purple-500">
            ShopHub
          </h1>
        </div>

        {/* Navigation */}
        <ul className="flex items-center gap-8 text-lg">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-purple-400 font-semibold"
                  : "hover:text-purple-400 transition duration-300"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-purple-400 font-semibold"
                  : "hover:text-purple-400 transition duration-300"
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-purple-400 font-semibold"
                  : "hover:text-purple-400 transition duration-300"
              }
            >
              Contact
            </NavLink>
          </li>

          <li>
          
          </li>

          <li>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive
                  ? "text-purple-400 font-semibold"
                  : "hover:text-purple-400 transition duration-300"
              }
            >
              Login
            </NavLink>
          </li>
        </ul>

        {/* Icons */}
        <div className="flex items-center gap-5 text-2xl">
          <IoSearch className="cursor-pointer hover:text-purple-400 transition duration-300" />

          <FaShoppingCart className="cursor-pointer hover:text-purple-400 transition duration-300" />

          <FaUserCircle className="cursor-pointer hover:text-purple-400 transition duration-300" />
        </div>

      </div>
    </nav>
  );
}

export default Navbar;