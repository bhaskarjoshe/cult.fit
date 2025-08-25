import { useEffect, useState } from "react";
import { getAllCities, getCentersInCity } from "../api/centers";
import CenterCard from "../components/CenterCard";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import FreeTrialModal from "../components/FreeTrialModal";

interface Center {
  id: number;
  name: string;
  address: string;
  city: string;
  latitude?: number;
  longitude?: number;
  contact?: string;
}

export const NearbyCenters = () => {
  const [cities, setCities] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [centers, setCenters] = useState<Center[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [freeTrialModal, setFreeTrialModal] = useState(false);
  const [selectedCenter, setSelectedCenter] = useState<Center | null>(null);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const data = await getAllCities();
        setCities(data);
        if (data.length > 0) setSelectedCity(data[0]);
      } catch (err) {
        console.error("Failed to load cities:", err);
      }
    };
    fetchCities();
  }, []);

  useEffect(() => {
    if (!selectedCity) return;
    const fetchCenters = async () => {
      setLoading(true);
      try {
        const data = await getCentersInCity(selectedCity);
        setCenters(data);
        setCurrentIndex(0);
      } catch (err) {
        console.error("Failed to load centers:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCenters();
  }, [selectedCity]);

  const nextSlide = () => {
    if (currentIndex < centers.length - 2) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="w-full p-5 rounded-2xl">
      {/* Header */}
      <h1 className="text-4xl font-bold mb-6 text-center">
        <span
          className="text-white bg-gray-700 px-6 py-2 rounded-xl"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          Book Free Trial at Your Nearby Centers
        </span>
      </h1>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl text-black">
          Centers in{" "}
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-neutral-700 text-white px-3 py-1 rounded-md ml-2 text-lg"
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </h2>

        <div className="flex gap-3">
          <button
            onClick={prevSlide}
            className="p-2 bg-gray-400 rounded-full text-white hover:bg-neutral-600"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 bg-neutral-700 rounded-full text-white hover:bg-neutral-600"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* Slider */}
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out gap-6"
          style={{
            transform: `translateX(-${currentIndex * (100 / 2)}%)`,
            width: `${(centers.length / 2) * 100}%`,
          }}
        >
          {loading ? (
            <p className="text-black">Loading centers...</p>
          ) : (
            centers.map((center) => (
              <CenterCard
                key={center.id}
                name={center.name}
                address={center.address}
                city={center.city}
                onTryFree={() => {
                  setSelectedCenter(center);
                  setFreeTrialModal(true);
                }}
              />
            ))
          )}
        </div>
      </div>

      {/* Free Trial Modal */}
      {freeTrialModal && selectedCenter && (
        <FreeTrialModal
          centerId={selectedCenter.id}
          isOpen={freeTrialModal}
          onClose={() => setFreeTrialModal(false)}
        />
      )}
    </div>
  );
};
