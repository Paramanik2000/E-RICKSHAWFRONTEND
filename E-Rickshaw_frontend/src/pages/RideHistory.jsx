import { useEffect, useState } from "react";
import { getUserRides, cancelRide } from "../api/ride.api";
import { useAuth } from "../auth/auth.context";

const RideHistory = () => {
  const { user } = useAuth();
  const [rides, setRides] = useState([]);

  useEffect(() => {
    loadRides();
  }, []);

  const loadRides = async () => {
    const res = await getUserRides(user.user_id);
    setRides(res.data);
  };

  const handleCancel = async (rideId) => {
    await cancelRide(rideId);
    loadRides();
  };

  return (
    <div className="dashboard-container">
      <h1>Ride History</h1>

      <table className="ride-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Pickup</th>
            <th>Drop</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rides.map((ride) => (
            <tr key={ride.id}>
              <td>{ride.id}</td>
              <td>{ride.pickup_location}</td>
              <td>{ride.drop_location}</td>
              <td>{ride.status}</td>
              <td>
                {ride.status === "BOOKED" && (
                  <button onClick={() => handleCancel(ride.id)}>
                    Cancel
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RideHistory;
