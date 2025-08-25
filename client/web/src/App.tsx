import { Route, Routes } from "react-router-dom";
import ProfilePage from "./pages/ProfilePage";
import FitnessPage from "./pages/FitnessPage";
import StorePage from "./pages/StorePage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/account" element={<ProfilePage />} />
        <Route path="/fitness" element={<FitnessPage />} />
        <Route path="/" element={<FitnessPage />} />
        <Route path="*" element={<FitnessPage />} />
        <Route path="/store" element={<StorePage activePass="cultfit-elite"/>} />
        <Route path="/store/cultfit-elite" element={<StorePage activePass="cultfit-elite"/>} />
        <Route path="/store/cultfit-pro" element={<StorePage activePass="cultfit-pro"/>} />
        <Route path="/store/cultfit-select" element={<StorePage activePass="cultfit-select"/>} />
        <Route path="/store/cultfit-bootcamp" element={<StorePage activePass="cultfit-bootcamp"/>} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default App;
