import { NavLink } from "react-router-dom";

const PassesNavBar = ({ activePass }: { activePass: string }) => {
  const baseClasses =
    "px-1 text-xs sm:text-sm sm:px-4 py-2 rounded-md transition-colors whitespace-nowrap";
  const activeClasses = "bg-gray-800 text-white font-semibold";
  const inactiveClasses = "hover:bg-gray-700 text-gray-200";

  return (
    <div className="w-full bg-gray-600 p-2">
      <div className="flex justify-center gap-2 sm:gap-4 overflow-x-auto scrollbar-hide">
        <NavLink
          to="/store/cultfit-elite"
          className={`${baseClasses} ${
            activePass === "cultfit-elite" ? activeClasses : inactiveClasses
          }`}
        >
          cultfit Elite
        </NavLink>

        <NavLink
          to="/store/cultfit-pro"
          className={`${baseClasses} ${
            activePass === "cultfit-pro" ? activeClasses : inactiveClasses
          }`}
        >
          cultfit Pro
        </NavLink>

        <NavLink
          to="/store/cultfit-select"
          className={`${baseClasses} ${
            activePass === "cultfit-select" ? activeClasses : inactiveClasses
          }`}
        >
          cultfit Select
        </NavLink>

        <NavLink
          to="/store/cultfit-bootcamp"
          className={`${baseClasses} ${
            activePass === "cultfit-bootcamp" ? activeClasses : inactiveClasses
          }`}
        >
          Bootcamp
        </NavLink>
      </div>
    </div>
  );
};

export default PassesNavBar;
