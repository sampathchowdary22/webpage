import React from 'react'
import '../styles/About.css'

import {FaShip,FaGlobe,FaShieldAlt,FaUsers} from 'react-icons/fa'

const About = () => {
    
  return (
  <div className="about-container">
    <div className="about-header">
        <h2>About Pacific Express</h2>
        <p>
          Leading the future of import/export logistics with innovative solutions and 
          unmatched reliability across the Pacific.
        </p>
      </div>

      <div className="about-card">
        <h3>Our Story</h3>
        <p>
          Founded in 2010, Pacific Express has grown from a regional shipping company to a 
          global leader in Pacific import/export services. Our commitment to excellence and 
          innovation has made us the preferred choice for businesses worldwide.
        </p>
        <p>
          With cutting-edge technology and a customer-first approach, we’ve revolutionized 
          the way goods move across the Pacific Ocean. Our fleet of modern cargo vessels and 
          extensive network of partners ensure your shipments arrive safely and on time, 
          every time.
        </p>
      </div>

      <div className="about-features">
        <div className="feature-card">
          <FaShip className="feature-icon" />
          <h4>Global Fleet</h4>
          <p>
            Modern cargo vessels covering all major Pacific routes with 
            state-of-the-art equipment.
          </p>
        </div>

        <div className="feature-card">
          <FaGlobe className="feature-icon" />
          <h4>Worldwide Network</h4>
          <p>
            Strategic partnerships across 50+ ports ensuring seamless international logistics.
          </p>
        </div>
         <div className="feature-card">
          <FaShieldAlt className="feature-icon" />
          <h4>Secure Transport</h4>
          <p>
            Advanced tracking and insurance coverage for complete peace of mind.
          </p>
        </div>

        <div className="feature-card">
          <FaUsers className="feature-icon" />
          <h4>Expert Team</h4>
          <p>
            Dedicated professionals with decades of experience in import/export operations.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
