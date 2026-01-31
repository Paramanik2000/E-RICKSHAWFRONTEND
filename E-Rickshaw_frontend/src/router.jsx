import { Routes, Route } from "react-router-dom";

import Login from "./auth/Login";
import Register from "./auth/Register";

import Home from "./pages/Home";
import UserDashboard from "./pages/UserDashboard";
import BookRide from "./pages/BookRide";

import ProtectedRoute from "./components/ProtectedRoute";

const Router = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected User Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/book-ride"
        element={
          <ProtectedRoute>
            <BookRide />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default Router;
