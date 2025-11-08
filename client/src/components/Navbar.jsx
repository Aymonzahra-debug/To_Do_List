import logo from "../assets/images/logo.jpg";
import { useState } from "react";
import { FaHome } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { Navigate } from "react-router-dom";

const menuItems = [
  { title: "Add Task", link: "/add-item" },
  { title: "About", link: "/about" },
  { title: "Contact-us", link: "/contact-us" },
  { title: "Customer Care", link: "/customer-care" },
];

const Navbar = () => {
  const Logout = () => {
    localStorage.clear();
    return <Navigate to="/login" />;
  };
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="justify-between border-black border-solid border-[0.05rem] flex items-center bg-red-300 h-20 shadow-md">
      <div className="flex items-center">
        <img
          className="rounded-[50%] ml-5 max-h-[50px] select-none pointer-events-none"
          src={logo}
          alt="Logo"
        />
        <h1 className="ml-5 font-bold text-2xl">&copy; DEV_AR</h1>
        <button className="ml-5 font-bold text-2xl" onClick={Logout}>Logout</button>
      </div>
      <div className="flex items-center justify-center text-center ">
        <NavLink to="/">
          <FaHome className="mr-3 text-3xl" />
        </NavLink>
        <button
          onClick={() => {
            setMenuOpen((prevState) => !prevState);
          }}
          className={`${
            menuOpen ? "rotate-180" : ""
          }  transition-all block mr-10`}
        >
          <div className="w-8 h-1 bg-black mt-1 mb-0"></div>
          <div className="w-8 h-1 bg-black mt-1 mb-0"></div>
          <div className="w-8 h-1 bg-black mt-1 mb-0"></div>
        </button>
        {menuOpen ? (
          <ul className="shadow-lg rounded-lg bg-white p-5 absolute right-3 top-12">
            {menuItems.map(({ title, link }, index) => (
              <li key={index} className="p-3">
                <NavLink
                  className="p-3 hover:bg-black hover:text-white hover:rounded-lg"
                  to={link}
                >
                  {title}
                </NavLink>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </nav>
  );
};

export default Navbar;
