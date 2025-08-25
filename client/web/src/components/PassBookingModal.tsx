import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import { getAllCities } from "../api/centers";
import { useAuthStore } from "../context/AuthContext";
import { bookPass } from "../api/passes";

interface PassBookingModalProps {
  onClose: () => void;
  plans: { label: string; price: number }[];
  defaultPlan: { label: string; price: number } | null;
  passID: number;
}

const PassBookingModal: React.FC<PassBookingModalProps> = ({
  onClose,
  plans,
  defaultPlan,
  passID,
}) => {
  const [cities, setCities] = useState<string[]>([]);
  const [city, setCity] = useState<string>("");
  const [startDate, setStartDate] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<{
    label: string;
    price: number;
  } | null>(defaultPlan || null);
  const { isLoggedIn } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const data = await getAllCities();
        setCities(data);
        if (data.length > 0) setCity(data[0]);
      } catch (err) {
        console.error("Failed to load cities:", err);
        toast.error("Failed to load cities.");
      }
    };
    fetchCities();
  }, []);

  const handleBook = async () => {
    if (!city || !startDate || !selectedPlan) {
      return toast.error("Please select city, start date and plan");
    }

    try {
      setLoading(true);
      await bookPass(passID, city, startDate, selectedPlan);
      setBooked(true);

      const planLabel = plans.find(
        (p) => p.price === selectedPlan.price
      )?.label;
      toast.success(
        `Subscription booked: ${planLabel} in ${city}, starting ${startDate}`
      );

      onClose();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50  flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 cursor-pointer"
        >
          <X size={22} />
        </button>

        {/* Title */}
        <h2 className="text-center text-xl font-bold mb-6 text-black">
          Buy Subscription
        </h2>

        {/* City */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1 cursor-pointer">
            Select City
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black cursor-pointer"
          >
            <option value="" className="text-gray-700 cursor-pointer">
              -- Choose a City --
            </option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Start Date */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1 cursor-pointer">
            Start Date
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black cursor-pointer"
          />
        </div>

        {/* Plans */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2 cursor-pointer">
            Choose a Plan
          </label>
          <div className="grid grid-cols-2 gap-3">
            {plans.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPlan(p)}
                className={`flex flex-col items-center justify-center rounded-lg border px-4 py-3 transition cursor-pointer ${
                  selectedPlan?.price === p.price
                    ? "border-pink-500 bg-pink-50 text-pink-700"
                    : "border-gray-300 text-gray-700 hover:border-pink-400"
                }`}
              >
                <span className="font-medium">{p.label}</span>
                <span className="text-sm">₹{p.price.toLocaleString()}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Book Button */}
        <div className="flex justify-center">
          <button
            onClick={handleBook}
            className="px-6 py-2 rounded-lg font-semibold bg-pink-600 text-white hover:bg-pink-700 transition cursor-pointer"
          >
            {isLoggedIn
              ? booked
                ? "BOOKED"
                : loading
                ? "BOOKING..."
                : "BOOK AND PAY AT CENTER"
              : "LOGIN TO BOOK"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PassBookingModal;
