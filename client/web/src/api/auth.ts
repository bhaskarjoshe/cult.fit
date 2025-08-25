import axios from "axios";

const API_BASE = "http://127.0.0.1:8000/api";

export const getProfile = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${API_BASE}/auth/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Failed to fetch profile:", error.response?.data || error.message);
    throw error;
  }
};

export const loginApi = async (payload: { email: string; password: string }) => {
  try {
    const response = await axios.post(`${API_BASE}/auth/login`, payload);
    return response.data;
  } catch (error: any) {
    console.error("Login failed:", error.response?.data || error.message);
    throw error;
  }
};

export const signupApi = async (payload: {
  name: string;
  email: string;
  password: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  goal: string;
}) => {
  try {
    const response = await axios.post(`${API_BASE}/auth/signup`, payload);
    return response.data;
  } catch (error: any) {
    console.error("Signup failed:", error.response?.data || error.message);
    throw error;
  }
};
