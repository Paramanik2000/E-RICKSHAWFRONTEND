import { useState } from "react";
import { updateAvailability } from "../api/driver.api";

export default function DriverDashboard() {
  const [available, setAvailable] = useState(false);

  const toggle = async () => {
    setAvailable(!available);
    await updateAvailability(1, !available);
  };

  return (
    <div className="card">
      <h2>Driver Dashboard</h2>
      <p>Status: {available ? "ONLINE" : "OFFLINE"}</p>
      <button onClick={toggle}>
        Go {available ? "Offline" : "Online"}
      </button>
    </div>
  );
}
