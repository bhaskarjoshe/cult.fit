import axios from "axios";

const API_BASE = "http://127.0.0.1:8000/api";

export const getAllCities = async () => {
  try {
    const response = await axios.get(`${API_BASE}/centers/cities`);
    return response.data;
  } catch (error: any) {
    console.error("Failed to fetch cities:", error.response?.data || error.message);
    throw error;
  }
};

export const getCentersInCity = async (city: string) => {
  try {
    const response = await axios.get(`${API_BASE}/centers/${city}`);
    return response.data;
  } catch (error: any) {
    console.error(`Failed to fetch centers in city ${city}:`, error.response?.data || error.message);
    throw error;
  }
};
