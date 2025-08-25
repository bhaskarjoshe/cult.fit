import { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { getPassInfo } from "../api/passes";
import type { Pass } from "../types/pass";
import { fallbackImagesUrl } from "../ui/fallbackImages";
import { passLogo } from "../ui/logo";

const PassesContainer = ({ activePass }: { activePass: string }) => {
  const [pass, setPass] = useState<Pass | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const passMap = {
    "cultfit-elite": 1,
    "cultfit-pro": 2,
    "cultfit-select": 3,
    "cultfit-bootcamp": 4,
  };

  useEffect(() => {
    const fetchPass = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getPassInfo(
          passMap[activePass as keyof typeof passMap]
        );
        setPass(data);
      } catch (err: any) {
        setError("Failed to load pass info.");
      } finally {
        setLoading(false);
      }
    };

    if (activePass) {
      fetchPass();
    }
  }, [activePass]);

  if (loading) {
    return (
      <div className="w-full p-6 text-center text-gray-400">
        Loading pass info...
      </div>
    );
  }

  if (error) {
    return <div className="w-full p-6 text-center text-red-400">{error}</div>;
  }

  if (!pass) {
    return (
      <div className="w-full p-6 text-center text-gray-400">No pass found.</div>
    );
  }

  // Ensure features is a string array
  const features: string[] = Array.isArray(pass.features)
    ? (pass.features as string[])
    : [];

  return (
    <div className="w-full flex flex-col-reverse lg:flex-row gap-6 p-6 lg:p-20 my-5">
      {/* Left Glass Panel (below on mobile, left on desktop) */}
      <div
        className="rounded-2xl p-6 lg:p-8 w-full lg:w-1/2 
        bg-white/10 backdrop-blur-md 
        shadow-lg border border-white/20 
        transition-transform hover:scale-[1.01]"
      >
        {/* Pass Header */}
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-4">
          cultpass{" "}
          {activePass === "cultfit-bootcamp" ? (
            <span className="text-3xl font-extrabold tracking-wide text-yellow-400">
              BOOTCAMP
            </span>
          ) : (
            <img
              src={passLogo[activePass as keyof typeof passLogo]}
              alt={pass.name}
              className="h-8"
            />
          )}
        </h2>

        {/* Description */}
        <p className="text-gray-300 text-lg mb-6 leading-relaxed">
          {pass.description}
        </p>

        {/* Features */}
        <ul className="flex flex-col gap-4">
          {features.map((feature: string, idx: number) => (
            <li
              key={idx}
              className="flex items-center gap-3 text-gray-200 text-lg"
            >
              <FaCheckCircle className="text-green-400 text-xl" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Right Image (above on mobile, right on desktop) */}
      <img
        src={fallbackImagesUrl[passMap[activePass as keyof typeof passMap] - 1]}
        alt={pass.name}
        className="w-full lg:w-2/3 rounded-2xl object-cover shadow-lg"
      />
    </div>
  );
};

export default PassesContainer;
