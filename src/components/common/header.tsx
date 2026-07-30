import { NavLink } from "react-router-dom";
import {
  Search,
  LogIn,
} from "lucide-react";

import logo from "@/assets/cpc-logo.png";

export function Header() {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `font-medium transition ${
      isActive
        ? "text-blue-700 border-b-2 border-blue-700 pb-1"
        : "text-gray-700 hover:text-blue-700"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <div className="flex items-center gap-4">

          <img
            src={logo}
            alt="CPC Logo"
            className="h-14 w-14"
          />

          <div>

            <h1 className="text-xl font-bold text-blue-900">
              CORDOVA PUBLIC COLLEGE
            </h1>

            <p className="text-sm text-gray-600">
              SCHOOL NEWS PORTAL
            </p>

          </div>

        </div>

        {/* Navigation */}

        <nav className="hidden gap-10 lg:flex">

          <NavLink to="/" className={navClass}>
            Home
          </NavLink>

          <NavLink to="/news" className={navClass}>
            News
          </NavLink>

          <NavLink to="/events" className={navClass}>
            Events
          </NavLink>

          {/* <NavLink to="/announcements" className={navClass}>
            Announcements
          </NavLink> */}

          <NavLink to="/about" className={navClass}>
            About Us
          </NavLink>

        </nav>

        {/* Right */}

        <div className="flex items-center gap-5">

          <button className="text-gray-700 hover:text-blue-700">
            <Search size={22} />
          </button>

          <button className="flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2 text-white transition hover:bg-blue-800">
            <LogIn size={18} />
            Login
          </button>

        </div>

      </div>
    </header>
  );
}