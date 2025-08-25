import React, { useState } from "react";
import cult_fit_logo from "../assets/cult-fit-icon.webp";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../context/AuthContext";
import { loginApi, signupApi } from "../api/auth";

interface LoginModalProps {
  onClose: () => void;
}

type FormData = {
  name?: string;
  email: string;
  password: string;
  age?: number;
  gender?: string;
  height?: number;
  weight?: number;
  goal?: string;
};

const LoginModal = ({ onClose }: LoginModalProps) => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    age: 0,
    gender: "",
    height: 0,
    weight: 0,
    goal: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await loginApi({
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.id);

      login({ token: data.token, userId: data.id });
      navigate("/");
      onClose();
    } catch (err: any) {
      console.error("Login failed:", err);
      setError(
        err.response?.data?.message || "Login failed. Please check credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await signupApi({
        name: formData.name!,
        email: formData.email,
        password: formData.password,
        age: formData.age!,
        gender: formData.gender!,
        height: formData.height!,
        weight: formData.weight!,
        goal: formData.goal!,
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.id);

      login({ token: data.token, userId: data.id });
      setIsSignup(false);
      navigate("/");
      onClose();
    } catch (err: any) {
      console.error("Signup failed:", err);
      setError(
        err.response?.data?.message || "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-black rounded-lg p-6 sm:p-8 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-md shadow-lg relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-white"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <img
            src={cult_fit_logo}
            alt="Cult Fit"
            className="h-16 w-auto mb-2 sm:h-20"
          />
          <span className="text-white text-xl sm:text-2xl font-semibold">
            cult.fit
          </span>
        </div>

        {/* Form */}
        <form
          className="space-y-4"
          onSubmit={(e) => (isSignup ? handleSignup(e) : handleLogin(e))}
        >
          {isSignup && (
            <>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-400 focus:outline-none py-2"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <div className="flex space-x-2">
                <label className="block text-sm text-gray-500">Age
                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-400 focus:outline-none py-2"
                  value={formData.age}
                  onChange={handleChange}
                  required
                />
                </label>

                <select
                  name="gender"
                  className="w-full bg-transparent border-b border-gray-600 text-white focus:outline-none py-2"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select Gender
                  </option>
                  <option value="male" className="text-black">
                    Male
                  </option>
                  <option value="female" className="text-black">
                    Female
                  </option>
                  <option value="other" className="text-black">
                    Other
                  </option>
                </select>
              </div>
              <div className="flex space-x-2">
                <label className="block text-sm text-gray-500">Height (cm)
                <input
                  type="number"
                  name="height"
                  placeholder="Height (cm)"
                  className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-400 focus:outline-none py-2"
                  value={formData.height}
                  onChange={handleChange}
                  required
                />
                </label>
                <label className="block text-sm text-gray-500">Weight (kg)
                <input
                  type="number"
                  name="weight"
                  placeholder="Weight (kg)"
                  className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-400 focus:outline-none py-2"
                  value={formData.weight}
                  onChange={handleChange}
                  required
                />
                </label>
              </div>

              <input
                type="text"
                name="goal"
                placeholder="Fitness Goal"
                className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-400 focus:outline-none py-2"
                value={formData.goal}
                onChange={handleChange}
                required
              />
            </>
          )}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-400 focus:outline-none py-2"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-400 focus:outline-none py-2"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {/* Error */}
          {error && (
            <p className="text-red-500 text-sm font-medium text-center">
              {error}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-200 text-black py-2 rounded-md font-medium hover:bg-white cursor-pointer transition disabled:opacity-50"
          >
            {loading ? "Please wait..." : isSignup ? "SIGN UP" : "LOGIN"}
          </button>
        </form>

        {/* Toggle Signup/Login */}
        <p className="text-gray-400 text-sm text-center mt-4">
          {isSignup ? "Already have an account?" : "New here?"}{" "}
          <span
            className="underline cursor-pointer text-white"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Login" : "Sign up"}
          </span>
        </p>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-600"></div>
          <span className="px-3 text-gray-400 text-sm">Or connect with</span>
          <div className="flex-grow border-t border-gray-600"></div>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center space-x-6 text-xl">
          <button className="bg-white p-2 rounded-full shadow hover:opacity-80 cursor-pointer">
            <FcGoogle />
          </button>
          <button className="bg-blue-600 p-2 rounded-full shadow hover:bg-blue-700 text-white cursor-pointer">
            <FaFacebookF />
          </button>
          <button className="bg-gray-700 p-2 rounded-full shadow hover:bg-gray-800 text-white cursor-pointer">
            <FaEnvelope />
          </button>
        </div>

        {/* Terms */}
        <p className="text-gray-400 text-xs text-center mt-6">
          * By Continuing you agree to the{" "}
          <span className="underline cursor-pointer">Terms of Services</span>{" "}
          and <span className="underline cursor-pointer">Privacy policy</span>.
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
