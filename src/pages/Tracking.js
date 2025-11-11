import React, { useEffect, useState } from "react";
import "../styles/Tracking.css";
import {
  FaMapMarkerAlt,
  FaCog,
  FaShip,
  FaTruck
} from "react-icons/fa";

const dummyData = {
  USER001: {
    shipmentId: "#SHP-78459631",
    from: "Port of Shanghai, China",
    to: "Port of Los Angeles, USA",
    arrival: "Nov 15, 2025",
    status: 1, 
  },
};

export default function Tracking() {
  const loggedUserId = "USER001"; 
  const [tracking, setTracking] = useState(null);

  useEffect(() => {
    
    setTracking(dummyData[loggedUserId] ?? null);
  }, []);

  const steps = [
    { key: "placed", label: "Placed", icon: <FaMapMarkerAlt /> },
    { key: "processing", label: "Processing", icon: <FaCog /> },
    { key: "intransit", label: "In Transit", icon: <FaShip /> },
    { key: "delivered", label: "Delivered", icon: <FaTruck /> },
  ];

  return (
    <div className="track-page-wrapper">
      
      <h1 className="track-title">Track Your Delivery</h1>

      {tracking ? (
        <div className="track-card compact">
          <div className="status-pill">
            {tracking.status === 3
              ? "Delivered"
              : tracking.status === 2
              ? "In Transit"
              : tracking.status === 1
              ? "Processing"
              : "Placed"}
          </div>

          <div className="route-row">
            <FaMapMarkerAlt className="pin-icon" />
            <div className="route-texts">
              <div className="route-label">Delivering to</div>
              <div className="route-main">
                {tracking.from} &nbsp;→&nbsp; {tracking.to}
              </div>
              <div className="route-eta">Estimated arrival: <strong>{tracking.arrival}</strong></div>
            </div>
          </div>

          <div className="timeline-row">
            <div className="timeline-line" />

            {steps.map((step, idx) => {
              const isCompleted = idx < tracking.status;
              const isCurrent = idx === tracking.status;
              const isBlink = tracking.status === 1 && idx === tracking.status + 1;

              const stateClass = isCompleted
                ? "step-completed"
                : isCurrent
                ? "step-current"
                : isBlink
                ? "step-blink"
                : "step-upcoming";

              return (
                <div key={step.key} className={`timeline-step ${stateClass}`}>
                  <div className="step-circle">
                    <div className="step-icon">{step.icon}</div>
                  </div>

                  {isBlink && <div className="blink-ring" aria-hidden />}

                  <div className="step-label">{step.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="track-card placeholder">
          <p>No shipment found for this account.</p>
        </div>
      )}
    </div>
  );
}
