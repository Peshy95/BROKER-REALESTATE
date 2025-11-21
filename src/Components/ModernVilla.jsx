import React from 'react';
import './mordernvilla.css'

const ModernVilla = () => {
  return (
    <div className="villa-container">
      <h1 className="title">Modern 3-Bedroom Villa</h1>
      <img
        src="main-villa.jpg"
        alt="Modern Villa"
        className="main-image"
      />
      <div className="thumbnail-gallery">
        <img src="thumb1.jpg" alt="View 1" />
        <img src="thumb2.jpg" alt="View 2" />
        <img src="thumb3.jpg" alt="View 3" />
        <img src="thumb4.jpg" alt="View 4" />
        <img src="thumb5.jpg" alt="View 5" />
      </div>

      <div className="details">
        <p><strong>Address:</strong> 123 Serenity Lane, Meadowville, 45678</p>
        <p><strong>Price:</strong> $2,500,000 (For Sale)</p>
        <ul>
          <li>3 Bedrooms</li>
          <li>2 Bathrooms</li>
          <li>2,400 sq ft</li>
        </ul>
      </div>

      <div className="description">
        <p>
          Welcome to your dream home at 123 Serenity Lane. This stunning modern villa offers a perfect blend of luxury, comfort, and style. Nestled in the quiet suburbs of Meadowville neighborhood, the property boasts an open-concept living area, state-of-the-art appliances, spacious accommodations, and gorgeous windows that flood the space with natural light.
        </p>
      </div>

      <div className="contact-agent">
        <h2>Contact Agent</h2>
        <p><strong>Agent:</strong> Johnathan Doe</p>
        <p><strong>Phone:</strong> +1 (555) 123-4567</p>
        <a href="https://api.whatsapp.com/send?phone=15551234567" className="whatsapp-button">
          Contact via WhatsApp
        </a>
      </div>
    </div>
  );
};

export default ModernVilla;
