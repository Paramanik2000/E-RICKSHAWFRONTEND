import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/auth.context";
import { bookRide } from "../api/ride.api";
import "../styles/bookRide.css";

const BookRide = () => {
  const { user } = useAuth();              // 🔐 logged-in user
  const navigate = useNavigate();

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [distance, setDistance] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!user || !user.user_id) {
      setError("User not authenticated. Please login again.");
      return;
    }

    try {
      setLoading(true);

      await bookRide({
        user_id: Number(user.user_id),     // ✅ CORRECT KEY
        pickup_location: pickup.trim(),
        drop_location: drop.trim(),
        distance_km: Number(distance),
      });

      setSuccess("✅ Ride booked successfully!");

      // Redirect after success
      setTimeout(() => {
        navigate("/dashboard");
      }, 1200);

    } catch (err) {
      console.error("BOOK RIDE ERROR:", err.response?.data || err);
      setError("❌ Failed to book ride. Please check details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bookride-page">
      <div className="bookride-card">
        <h1>🚕 Book a Ride</h1>
        <p className="subtitle">
          Enter pickup and drop location to book an e-rickshaw.
        </p>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Pickup Location</label>
            <input
              type="text"
              placeholder="City Mall"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Drop Location</label>
            <input
              type="text"
              placeholder="Railway Station"
              value={drop}
              onChange={(e) => setDrop(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Distance (km)</label>
            <input
              type="number"
              step="0.1"
              placeholder="5.2"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Booking..." : "Book Ride"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookRide;
