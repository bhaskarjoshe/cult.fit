import axios from "axios";

const API_BASE = "http://127.0.0.1:8000/api";

export const getPassInfo = async (id: number) => {
  try {
    const response = await axios.get(`${API_BASE}/passes/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(
      `Failed to fetch pass with ID ${id}:`,
      error.response?.data || error.message
    );
    throw error;
  }
};

export const bookPass = async (
  passID: number,
  city: string,
  startDate: string,
  selectedPlan: { label: string; price: number }
) => {
  try {
    const token = localStorage.getItem("token");
    const selectedPlanPrice = selectedPlan.price;
    const selectedPlanLabel = selectedPlan.label;
    const response = await axios.post(
      `${API_BASE}/pass_booking`,
      {
        pass_id: passID,
        city,
        start_date:startDate,
        amount:selectedPlanPrice,
        selected_plan:selectedPlanLabel,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error: any) {
    console.error(
      `Failed to book pass for city ${city}:`,
      error.response?.data || error.message
    );
    throw error;
  }
};

export const getCurrentUserPasses = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${API_BASE}/pass_booking`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error: any) {
    console.error(
      `Failed to fetch passes for current user:`,
      error.response?.data || error.message
    );
    throw error;
  }
};
