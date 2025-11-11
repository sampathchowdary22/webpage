import React from "react";
import "../styles/Services.css";
import {
  IoBoatOutline,
  IoCubeOutline,
  IoSyncOutline,
  IoBusOutline,
} from "react-icons/io5";

const Services = () => {
  return (
    <div className="services-page">
      <h2 className="services-title">Our Services</h2>
      <p>
        Comprehensive logistics solutions tailored to your import/export needs across the<br /> pacific region.
        </p>
      <div className="services-grid">
        <div className="service-card">
          <div className="icon-circle">
            <IoBoatOutline className="service-icon" />
          </div>
          <h3>Ocean Freight</h3>
          <ul>
            <p>Full Container Load (FCL) and Less than Container Load (LCL) Shipping across all pacific routes.</p>
            <li>Door-to-Door Delivery</li>
            <li>Customs Clearance</li>
            <li>Real-time tracking</li>
          </ul>
        </div>
        <div className="service-card">
          <div className="icon-circle">
            <IoCubeOutline className="service-icon" />
          </div>
          <h3>Container Services</h3>
          <ul>
            <p>Specialized container solutions for all cargo types<br />including refrigerated and oversized shipments</p>
            <li>20ft & 40ft containers</li>
            <li>Temparature Controlled</li>
            <li>Heavy cargo handling</li>
          </ul>
        </div>
        <div className="service-card">
          <div className="icon-circle">
            <IoSyncOutline className="service-icon" />
          </div>
          <h3>Import/Export</h3>
          <ul>
            <p>Complete import and export documentation and<br />logistics management services.</p>
            <li>Documentation support</li>
            <li>Compliance assistance</li>
            <li>Multi-modal Solutions</li>
          </ul>
        </div>
        <div className="service-card">
          <div className="icon-circle">
            <IoBusOutline className="service-icon" />
          </div>
          <h3>Inland Transport</h3>
          <p>Seamless ground transportation connecting ports to<br />your final destination.</p>
          <ul>
            <li>Last-mile delivery</li>
            <li>Warehousing options</li>
            <li>Distribution network</li>
          </ul>
        </div>

      </div>

      <div className="cta-section">
        <h2>Ready to Ship?</h2>
        <p>Get a custom quote for your shipment today.Our team will respond within 24 hours with<br />competitive pricing and routing options.</p>
        <button className="cta-button">Request a Quote</button>
      </div>
    </div>
  );
};

export default Services;
