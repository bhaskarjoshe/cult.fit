import React from "react";
import { FaTrash } from "react-icons/fa";

interface BookingCardProps {
  booking: any;
  onDelete: (id: number) => void;
}

const BookingCard: React.FC<BookingCardProps> = ({ booking, onDelete }) => {
  return (
    <div className="bg-white border border-gray-200 shadow-md rounded-2xl p-6 w-full flex flex-col gap-4 hover:shadow-lg transition">
      {/* Header Row: Center Name + Status */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="font-bold text-lg text-gray-800">
            {booking.center?.name || "Center"}
          </h2>
          <p className="text-sm text-gray-500">
            {booking.center?.city} • {booking.center?.contact}
          </p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            booking.status === "confirmed"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {booking.status}
        </span>
      </div>

      {/* Address */}
      <p className="text-sm text-gray-600">{booking.center?.address}</p>

      {/* Day & Time */}
      <div className="flex justify-between items-center w-full">
        <p className="bg-gray-100 px-4 py-2 rounded-lg inline-block text-gray-700 font-medium">
          {booking.day} at {booking.time}
        </p>
        <button
          onClick={() => onDelete(booking.id)}
          className="text-red-500 hover:text-red-700 transition-colors"
          title="Cancel Booking"
        >
          <FaTrash size={18} className="cursor-pointer" />
        </button>
      </div>
    </div>
  );
};

export default BookingCard;
