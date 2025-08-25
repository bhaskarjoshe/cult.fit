import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { RiUserLine } from "react-icons/ri";
import {
  FaCog,
  FaLifeRing,
  FaSignOutAlt,
  FaBoxOpen,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../context/AuthContext";
import { getProfile } from "../api/auth";
import { TbBrandBooking } from "react-icons/tb";
import { ProfileContainer } from "../container/ProfileContainer";
import { BookingsContainer } from "../container/BookingsContainer";
import { ActivePacksContainer } from "../container/ActivePacksContainer";
import type { User } from "../types/user";

const ProfilePage = () => {
  const { logout } = useAuthStore();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Account"); 
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setUser(data);
      } catch (err) {
        console.error("Failed to fetch user profile:", err);
        setError("Failed to load profile. Please login again.");
        logout();
        navigate("/");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [logout, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    logout();
    navigate("/");
  };

  if (loading) return <p className="text-gray-700 p-6">Loading profile...</p>;
  if (error) return <p className="text-red-500 p-6">{error}</p>;

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <aside
          className={`fixed md:static z-20 inset-y-0 left-0 w-64 transform ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0 transition-transform duration-200 ease-in-out bg-white shadow-lg p-6 flex flex-col`}
        >
          <div className="flex items-center justify-between md:justify-start space-x-3 mb-16 mt-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <RiUserLine className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <h2 className="font-semibold">{user?.name}</h2>
                <button
                  className="text-sm text-pink-600"
                  onClick={() => setActiveTab("Account")}
                >
                  View Profile
                </button>
              </div>
            </div>
            <button
              className="md:hidden text-gray-600"
              onClick={() => setIsSidebarOpen(false)}
            >
              ✕
            </button>
          </div>

          <nav className="flex-1 space-y-3">
            {[
              { label: "Account", icon: <FaCog /> },
              { label: "Bookings", icon: <TbBrandBooking /> },
              { label: "Active Packs", icon: <FaBoxOpen /> },
              { label: "Support", icon: <FaLifeRing /> },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center justify-between cursor-pointer ${
                  activeTab === item.label
                    ? "text-pink-600 font-semibold"
                    : "text-gray-700 hover:text-pink-600"
                }`}
                onClick={() => {
                  setActiveTab(item.label);
                  setIsSidebarOpen(false);
                }}
              >
                <span>{item.label}</span>
                <span className="w-5 h-5">{item.icon}</span>
              </div>
            ))}

            <div
              className="flex items-center justify-between text-gray-700 hover:text-red-600 cursor-pointer"
              onClick={handleLogout}
            >
              <span>Logout</span>
              <FaSignOutAlt className="w-5 h-5" />
            </div>
          </nav>
        </aside>

        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-30 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-10">
          <button
            className="md:hidden mb-4 px-4 py-2 bg-pink-600 text-white rounded-lg"
            onClick={() => setIsSidebarOpen(true)}
          >
            ☰ Menu
          </button>

          <div className="flex items-center justify-center mb-6">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLMI5YxZE03Vnj-s-sth2_JxlPd30Zy7yEGg&s"
              alt="profile"
              className="w-24 h-24 rounded-full"
            />
          </div>

          {activeTab === "Account" && user && <ProfileContainer user={user} />}
          {activeTab === "Bookings" && <BookingsContainer />}
          {activeTab === "Active Packs" && <ActivePacksContainer />}
          {activeTab === "Support" && (
            <p className="text-gray-600">Contact support at support@example.com</p>
          )}
        </main>
      </div>
    </>
  );
};

export default ProfilePage;
