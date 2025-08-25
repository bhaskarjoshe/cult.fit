import React, { useState } from "react";
import { X } from "lucide-react";
import { bookFreeSlot } from "../api/booking";
import { toast } from "react-toastify";
import { useAuthStore } from "../context/AuthContext";

interface TryForFreeModalProps {
  centerId: number;
  isOpen: boolean;
  onClose: () => void;
}

const TryForFreeModal: React.FC<TryForFreeModalProps> = ({
  centerId,
  isOpen,
  onClose,
}) => {
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);
  const { isLoggedIn } = useAuthStore();

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const timeSlots: Record<string, string[]> = {
    Mon: ["6:00 AM - 10:31 PM", "5:00 PM - 9:00 PM"],
    Tue: ["6:30 AM - 11:00 PM"],
    Wed: ["6:00 AM - 11:00 PM"],
    Thu: ["6:30 AM - 11:00 AM", "5:00 PM - 9:00 PM"],
    Fri: ["6:00 AM - 9:00 PM"],
    Sat: ["6:00 AM - 9:00 PM"],
    Sun: ["6:00 AM - 9:00 PM"],
  };

  const handleBook = async () => {
    if (!day || !time) return toast.error("Please select both day and time");
    try {
      setLoading(true);
      await bookFreeSlot(centerId, day, time);
      setBooked(true);
      toast.success("Booking successful!");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 relative overflow-y-auto max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 cursor-pointer"
        >
          <X size={22} />
        </button>

        {/* Title */}
        <h2 className="text-center text-xl font-bold mb-4 ">Try For Free</h2>

        {/* QR Code */}
        <div className="flex justify-center mb-4">
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=FreeWorkout"
            alt="QR Code"
            className="w-36 h-36"
          />
        </div>
        <p className="text-center text-sm text-gray-600 mb-6">
          Scan the QR code at the gym entry to avail free workout
        </p>

        {/* Gym Opening Hours + Select Booking */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-2">
            Gym Opening Hours
          </h3>
          <p className="text-green-600 font-medium mb-2">Open</p>

          {/* Select Day */}
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Day
            </label>
            <select
              value={day}
              onChange={(e) => {
                setDay(e.target.value);
                setTime("");
              }}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700"
            >
              <option value="">-- Choose a Day --</option>
              {days.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Select Time */}
          {day && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Time
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700"
              >
                <option value="">-- Choose a Time --</option>
                {timeSlots[day].map((slot, i) => (
                  <option key={i} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* What to Expect */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-2">What To Expect</h3>
          <ul className="list-disc pl-5 space-y-1 text-gray-600 text-sm">
            <li>Guided gym tour</li>
            <li>Free body composition check</li>
            <li>Free workout with trainer guidance</li>
          </ul>
        </div>

        {/* Note */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-1">Note</h3>
          <p className="text-gray-600 text-sm">
            Limited capacity at Gym. We recommend booking.
          </p>
        </div>

        {/* Book Button */}
        <div className="flex justify-center">
          <button
            onClick={handleBook}
            disabled={booked || !isLoggedIn || loading}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              booked || !isLoggedIn || loading
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-pink-600 text-white hover:bg-pink-700 cursor-pointer"
            }`}
          >
            {isLoggedIn
              ? booked
                ? "BOOKED"
                : loading
                ? "BOOKING..."
                : "BOOK SLOT"
              : "LOGIN TO BOOK"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TryForFreeModal;
