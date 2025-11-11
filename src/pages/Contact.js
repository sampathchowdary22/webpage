import React from "react";
import "../styles/Contact.css";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="contact-page">
      <h2 className="contact-title">
        Contact <span>Us</span>
      </h2>
      <p className="contact-subtitle">
        Have questions about our services? Get in touch with our team and we'll help you
        find the perfect shipping solution.
      </p>

      <div className="contact-container">
        <div className="contact-form">
          <h3>Get in Touch</h3>
          <form>
            <h4>Name</h4>
            <input type="text" placeholder="John Doe" />
            <h4>Email</h4>
            <input type="email" placeholder="john@example.com" />
            <h4>contact number</h4>
            <input type="text" placeholder="+1 (555) 123-4567" />
            <h4>Message</h4>
            <textarea placeholder="Tell us about your shipping needs..."></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        <div className="contact-info">
          <div className="info-card">
            <Mail className="icon" />
            <div>
              <h4>Email</h4>
              <p>info@pacificexpress.com</p>
            </div>
          </div>

          <div className="info-card">
            <Phone className="icon" />
            <div>
              <h4>Phone</h4>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>

          <div className="info-card">
            <MapPin className="icon" />
            <div>
              <h4>Head Office</h4>
              <p>1234 Harbor Blvd, San Francisco, CA 94105</p>
            </div>
          </div>

          <div className="info-card">
            <Clock className="icon" />
            <div>
              <h4>Business Hours</h4>
              <p>Mon–Fri: 8AM–6PM PST</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
