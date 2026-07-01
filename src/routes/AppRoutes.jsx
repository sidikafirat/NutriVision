import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import FoodAnalysis from "../pages/FoodAnalysis";
import Reports from "../pages/Reports";
import IotScale from "../pages/IotScale";
import Profile from "../pages/Profile";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/analyze" element={<FoodAnalysis />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/iot" element={<IotScale />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default AppRoutes;