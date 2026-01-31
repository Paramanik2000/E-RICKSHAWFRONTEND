import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/auth.context";
import API from "../api/axios";
import "../styles/dashboard.css";

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activeRide, setActiveRide] = useState(null);
  const [totalRides, setTotalRides] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.user_id) {
      loadRides();
    }
  }, [user]);

  const loadRides = async () => {
    try {
      const res = await API.get(`/api/rides/user/${user.user_id}`);

      setTotalRides(res.data.length);

      const ongoing = res.data.find(
        (ride) => ride.status !== "COMPLETED" && ride.status !== "CANCELLED"
      );

      setActiveRide(ongoing || null);
    } catch (err) {
      console.error("Failed to fetch rides", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p style={{ padding: "40px" }}>Loading dashboard...</p>;
  }

  return (
    <div className="dashboard-container">
      {/* HEADER */}
      <div className="dashboard-header">
        <h1>Welcome 👋</h1>
        <p>Manage your rides and track current bookings</p>
      </div>

      {/* STATS */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Rides</h3>
          <p>{totalRides}</p>
        </div>

        <div className="stat-card">
          <h3>Active Ride</h3>
          <p className={activeRide ? "active" : ""}>
            {activeRide ? "Yes" : "No"}
          </p>
        </div>

        <div className="stat-card">
          <h3>Current Status</h3>
          <p>{activeRide ? activeRide.status : "-"}</p>
        </div>
      </div>

      {/* ACTIVE RIDE INFO */}
      {activeRide && (
        <div className="stat-card" style={{ marginBottom: "40px" }}>
          <h3>🚕 Current Ride Details</h3>
          <p>Pickup: {activeRide.pickup_location}</p>
          <p>Drop: {activeRide.drop_location}</p>
          <p>Fare: ₹{activeRide.fare}</p>
          <p>
            Driver:{" "}
            {activeRide.driver_id
              ? `Assigned (ID ${activeRide.driver_id})`
              : "Waiting"}
          </p>
        </div>
      )}

      {/* ACTIONS */}
      <div className="action-grid">
        <div className="action-card" onClick={() => navigate("/book-ride")}>
          <h2>🚕 Book a Ride</h2>
          <p>Quickly book a new e-rickshaw ride</p>
        </div>

        <div
          className="action-card secondary"
          onClick={() => navigate("/rides")}
        >
          <h2>📜 Ride History</h2>
          <p>View all your past rides and details</p>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
