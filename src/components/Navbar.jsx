import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `text-lg font-bold transition-transform duration-200 ${isActive ? "text-activeText" : "hover:scale-105 hover:text-heading"}`;

  return (
    <nav className="text-body px-6 md:px-12 lg:px-20 py-4 shadow-md">
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="text-4xl text-decorative font-extrabold tracking-tight"
        >
          Mr. Task
        </Link>
        {/* Desktop */}
        <div className="hidden md:flex items-center justify-center gap-8">
          <NavLink to="/" className={navClass}>
            Dashboard
          </NavLink>
          <NavLink to="/tasks" className={navClass}>
            Tasks
          </NavLink>
          <NavLink to="/analytics" className={navClass}>
            Analytics
          </NavLink>
        </div>

        {/* Mobile Menu button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Dropdown mobile */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-4 pb-4 border-t pt-4">
          <NavLink onClick={() => setOpen(false)} to="/" className={navClass}>
            Dashboard
          </NavLink>
          <NavLink
            onClick={() => setOpen(false)}
            to="/tasks"
            className={navClass}
          >
            Tasks
          </NavLink>
          <NavLink
            onClick={() => setOpen(false)}
            to="/analytics"
            className={navClass}
          >
            Analytics
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
