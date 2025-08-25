import axios from "axios";

const API_BASE = "http://127.0.0.1:8000/api";

export const getBookings = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${API_BASE}/bookings`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error: any) {
    console.error("Failed to fetch bookings:", error.response?.data || error.message);
    throw error;
  }
};

export const bookFreeSlot = async (centerid: number, day: string, time: string) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.post(
      `${API_BASE}/bookings`,
      { center_id: centerid, day, time },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error: any) {
    const backendMessage = error.response?.data?.detail;

    if (backendMessage === "Booking already exists") {
      throw new Error(
        "Already booked for the current time and date. Feel Free to choose another slot!"
      );
    }

    console.error("Failed to book slot:", backendMessage || error.message);
    throw error;
  }
};


export const cancelBooking = async (bookingId: number) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.delete(`${API_BASE}/bookings/${bookingId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error: any) {
    console.error("Failed to cancel booking:", error.response?.data || error.message);
    throw error;
  }
};
