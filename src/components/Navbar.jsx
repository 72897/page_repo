import React from "react";
import toast from "react-hot-toast";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import logo from "../assets/Logo.svg";

const button = "bg-richblack-800 text-richblack-100 py-2 px-3 rounded-[8px] border border-richblack-700";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    toast.success("Logged Out");
    navigate("/");
  }

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 w-11/12 max-w-[1160px] py-4 mx-auto">
      <Link to="/">
        <img src={logo} alt="StudyNotion home" width={160} height={32} />
      </Link>

      <nav className="text-richblack-100 flex gap-x-6 max-sm:order-last max-sm:w-full max-sm:justify-center">
        {[["/", "Home"], ["/about", "About"], ["/contact", "Contact"]].map(([to, text]) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? "text-yellow-50" : "")}>
            {text}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-x-3">
        {user ? (
          <>
            <Link to="/dashboard" className={button}>Dashboard</Link>
            <button className={button} onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className={button}>Login</Link>
            <Link to="/signup" className={button}>Signup</Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
