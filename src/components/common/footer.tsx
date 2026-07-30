import { NavLink } from "react-router";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* School Info */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              School News Portal
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Stay connected with the latest campus news, announcements,
              events, and student achievements all in one place.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>

            <nav className="flex flex-col space-y-3">
              <NavLink
                to="/"
                className="hover:text-blue-400 transition-colors"
              >
                Home
              </NavLink>

              <NavLink
                to="/news"
                className="hover:text-blue-400 transition-colors"
              >
                News
              </NavLink>

              <NavLink
                to="/events"
                className="hover:text-blue-400 transition-colors"
              >
                Events
              </NavLink>

              <NavLink
                to="/about"
                className="hover:text-blue-400 transition-colors"
              >
                About Us
              </NavLink>






              {/* <NavLink
                to="/announcements"
                className="hover:text-blue-400 transition-colors"
              >
                Announcements
              </NavLink> */}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact
            </h3>

            <div className="space-y-2 text-sm text-gray-400">
              <p>Email: cordovapubliccollege@school.edu</p>
              <p>Phone: (+63) 912 345 6789</p>
              <p>Address:  Cordova Public School</p>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} School News Portal. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}