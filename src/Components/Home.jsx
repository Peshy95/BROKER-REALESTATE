import React from "react";
import { Link } from "react-router-dom"; // <-- for navigation
import { FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaWhatsapp } from "react-icons/fa";
import './Home.css';

const listings = [
  {
    id: 1,
    price: "$350,000",
    location: "Nairobi, Kenya",
    beds: 3,
    baths: 2,
    area: "1,200 sqft",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3mBkQqG9i75HjYDSTgouKisl9ZnCFHq4e2dO5aWj50Hvl7nMzR-J_W_cAi55S5lAdHIXFcE2oueuWLooByqaJv54lclF4OPo-ol0H8lcKlC70fsc2sPmm1i77HsJaR-m4e3pSw1WH0LQXESOCLq8NelIqzTh6SLL4GI_6hzL0RE04ngSOfOTBZGb7OLvWgDcXW_a7-LvBsIlSjfaddBUuL2rqAc4bBtmSGkD9Z4y1bQE4E2CzG_pY5GZQtw0KWMMEk0zApEUcNE6A",
    whatsapp: "+254700000001",
  },
  {
    id: 2,
    price: "$450,000",
    location: "Mombasa, Kenya",
    beds: 4,
    baths: 3,
    area: "1,500 sqft",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQmLQaE0JFwZ16_DwYGPzbk_c0TT3PIlf-Bc4xZj5y2Fz22S6OWvAWmSgtWM8bYSiUgYzgl9q_P4T1VcGiPYpo3V4TdD-d_hAJSr7DC0OaCsPVTaQFdnnd7fBVo-WEtjWnl76tgIBivEIEsjoVUpPsahKQIGliHEstQw1wBCFizvnRpfd8_1XWokerjDp7Elawkl1cbZE-UwEouoTR2whCSs24vZjuI3czF-qv9EYntHeLnCQzVIGyFYioHjadYhxXXLua8WYVy74G",
    whatsapp: "+254700000002",
  },
  // add remaining listings...
];

export default function Home() {
  return (
    <div className="page-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">🏠</div>
            <div className="logo-text">HomeFinder</div>
          </div>
          <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/listings" className="nav-link">Listings</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </nav>

          <div className="header-actions">
            <button className="btn-login">Login</button>
            <button className="btn-signup">Sign Up</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-title">
            <h1>Find Your Dream Home</h1>
            <p>Search the best properties in Kenya with ease.</p>
          </div>

          {/* Search Box */}
          <div className="search-box">
            <div className="search-grid">
              <div className="search-field location">
                <label>Location</label>
                <div className="input-wrapper">
                  <FaMapMarkerAlt className="input-icon" />
                  <input type="text" className="search-input" placeholder="Enter location" />
                </div>
              </div>
              <div className="search-field">
                <label>Property Type</label>
                <select className="search-select">
                  <option>House</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                </select>
              </div>
              <div className="search-field">
                <label>Min Price</label>
                <input type="text" className="search-input" placeholder="$" />
              </div>
              <div className="search-field">
                <label>Max Price</label>
                <input type="text" className="search-input" placeholder="$" />
              </div>
            </div>
            <button className="btn-search">Search</button>
          </div>
        </div>
      </section>

      {/* Listings Section (Preview) */}
      <section className="listings-section">
        <div className="listings-content">
          <h2 className="listings-title">Latest Listings</h2>
          <div className="listings-grid">
            {listings.slice(0, 3).map((listing) => ( // Show only first 3
              <div className="listing-card" key={listing.id}>
                <img src={listing.image} alt="Property" className="listing-image" />
                <div className="listing-details">
                  <div className="listing-price">{listing.price}</div>
                  <div className="listing-location">{listing.location}</div>
                  <div className="listing-features">
                    <div className="feature">
                      <FaBed className="feature-icon" /> {listing.beds} Beds
                    </div>
                    <div className="feature">
                      <FaBath className="feature-icon" /> {listing.baths} Baths
                    </div>
                    <div className="feature">
                      <FaRulerCombined className="feature-icon" /> {listing.area}
                    </div>
                  </div>
                  <button
                    className="btn-whatsapp"
                    onClick={() =>
                      window.open(
                        `https://wa.me/${listing.whatsapp}?text=I'm interested in this property`,
                        "_blank"
                      )
                    }
                  >
                    <FaWhatsapp className="whatsapp-icon" /> Contact
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* See All Listings Button */}
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <Link to="/listings" className="btn-search">View All Listings</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About Us</h3>
            <p>We help you find your perfect home easily and quickly.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/listings">Listings</Link></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: info@homefinder.com</p>
            <p>Phone: +254 700 000 000</p>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">🐦</a>
              <a href="#" className="social-link">📸</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
