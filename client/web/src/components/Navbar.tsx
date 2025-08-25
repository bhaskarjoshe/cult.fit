import { useEffect, useState } from "react";
import cult_fit_logo from "../assets/cult-fit-seeklogo.png";
import { RiUserLine } from "react-icons/ri";
import { MdOutlineShoppingCart } from "react-icons/md";
import { RxHamburgerMenu } from "react-icons/rx";
import LoginModal from "./LoginModal";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../context/AuthContext";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const { isLoggedIn, login } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    if (token && userId) {
      login({ token, userId: Number(userId) });
    }
  }, [login]);

  const handleIconClick = () => {
    if (isLoggedIn) {
      navigate("/account");
    } else {
      setIsLoginModalOpen(true);
    }
  };

  return (
    <nav className="bg-gray-700 p-2 relative">
      <div className="flex items-center justify-between mx-2">
        {/* Logo */}
        <img
          src={cult_fit_logo}
          alt="CultFit Logo"
          className="cursor-pointer"
          onClick={() => navigate("/")}
        />

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-gray-200 text-lg font-medium">
          <NavLink
            to="/fitness"
            className={() =>
              `cursor-pointer hover:text-white ${
                location.pathname === "/" ||
                location.pathname.startsWith("/fitness")
                  ? "underline underline-offset-8 decoration-2"
                  : ""
              }`
            }
          >
            FITNESS
          </NavLink>

          <NavLink
            to="/store"
            className={({ isActive }) =>
              `cursor-pointer hover:text-white ${
                isActive ? "underline underline-offset-8 decoration-2" : ""
              }`
            }
          >
            STORE
          </NavLink>
          <NavLink
            to="/blogs"
            className={({ isActive }) =>
              `cursor-pointer hover:text-white ${
                isActive ? "underline underline-offset-8 decoration-2" : ""
              }`
            }
          >
            BLOGS
          </NavLink>
        </div>
        {/* Icons + Burger */}
        <div className="flex items-center space-x-4 text-white text-2xl">
          <RiUserLine
            className={`cursor-pointer  ${
              isLoggedIn
                ? "bg-white text-black rounded-2xl p-1"
                : "text-gray-300 hover:text-gray-300"
            }`}
            onClick={handleIconClick}
          />
          <MdOutlineShoppingCart className="cursor-pointer hover:text-gray-300" />

          {/* Burger only on mobile */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            <RxHamburgerMenu />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute right-1 mt-1 top-full bg-gray-700 shadow-md rounded-md flex flex-col items-center w-40 py-2 md:hidden">
          <span className="py-2 w-full text-center hover:bg-gray-600 cursor-pointer text-gray-200 text-sm active:un">
            FITNESS
          </span>
          <span className="py-2 w-full text-center hover:bg-gray-600 cursor-pointer text-gray-200 text-sm">
            BLOGS
          </span>
          <span className="py-2 w-full text-center hover:bg-gray-600 cursor-pointer text-gray-200 text-sm">
            STORE
          </span>
        </div>
      )}
      {/* Login Modal */}
      {isLoginModalOpen && (
        <LoginModal onClose={() => setIsLoginModalOpen(false)} />
      )}
    </nav>
  );
};

export default Navbar;
