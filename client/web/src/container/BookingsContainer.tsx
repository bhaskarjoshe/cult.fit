import { useEffect, useState } from "react";
import { getBookings, cancelBooking } from "../api/booking";
import BookingCard from "../components/BookingCard";

export const BookingsContainer = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await getBookings();
        setBookings(data);
      } catch (err) {
        console.error("Error loading bookings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await cancelBooking(id);
      setBookings((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      console.error("Error deleting booking:", err);
    }
  };

  if (loading) return <p>Loading bookings...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">My Bookings</h1>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};
