import { Link } from "react-router-dom";

import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Home.css";

function Home() {
  const location = useLocation();
  const userName = location.state?.userName;

  const services = [
    {
      icon: "🏦",
      title: "Banking",
      description: "Book appointments for banking services without waiting in long queues.",
      sector: "Banking"
    },
    {
      icon: "🏥",
      title: "Healthcare",
      description: "Schedule doctor consultations and healthcare appointments easily.",
      sector: "Healthcare"
    },
    {
      icon: "🎓",
      title: "Education",
      description: "Manage admission enquiries and student-related services.",
      sector: "Education"
    }
  ];

  return (
    <div className="home-page">

      {/* Navbar */}
      <nav className="navbar">
        <Link to="/" className="logo">
          <span>Q</span> Queue
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <Link to="/my-appointments" className="nav-button">
          My Appointments
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">

          <span className="hero-tag">
            SMART DIGITAL QUEUE SYSTEM
          </span>

          <h1>
            Skip The Queue,
            <span> Save Your Time.</span>
          </h1>

          <p>
            Welcome {userName || "to Queue"}! Book your appointments
            online and manage your waiting time easily.
            No more standing in long queues.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-button">
              Book Appointment →
            </a>

            <Link to="/my-appointments" className="secondary-button">
              My Appointments
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>Easy</h3>
              <p>Online Booking</p>
            </div>

            <div>
              <h3>Smart</h3>
              <p>Token System</p>
            </div>

            <div>
              <h3>Fast</h3>
              <p>Less Waiting</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="queue-card">
            <div className="queue-icon">📱</div>
            <h2>Smart Queue</h2>
            <p>Your time matters!</p>

            <div className="token-box">
              <span>Your Token Number</span>
              <h1>Q 025</h1>
              <p>Appointment Confirmed ✓</p>
            </div>

            <div className="queue-bottom">
              <span>⚡ Quick Booking</span>
              <span>✓ Easy Access</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <span>OUR SERVICES</span>
          <h2>Choose Your Service</h2>
          <p>
            Select a sector and book your appointment in a few clicks.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.sector}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <Link
                to={`/book-appointment?sector=${service.sector}`}
                className="service-button"
              >
                Book Now →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* OUR FEATURES Section */}

      <section className="features-section" id="features">
  <div className="features-heading">
    <p className="features-subtitle">OUR FEATURES</p>
    <h2>Smart Management Made Easy</h2>
    <p>
      Experience a smarter and faster way to manage appointments
      and queues with SmartQ.
    </p>
  </div>

  <div className="features-container">

    <Link to="/book-appointment?sector=Banking" className="feature-card">
      <div className="feature-icon">📅</div>
      <h3>Online Appointment</h3>
      <p>Book appointments anytime, anywhere.</p>
      <span>Explore More →</span>
    </Link>

    <Link to="/queue-status" className="feature-card">
      <div className="feature-icon">🎟️</div>
      <h3>Digital Token</h3>
      <p>Get your token without standing in a queue.</p>
      <span>Explore More →</span>
    </Link> 

    <Link to="/admin" className="feature-card">
      <div className="feature-icon">⚙️</div>
      <h3>Management</h3>
      <p>Manage services easily in one platform.</p>
      <span>Explore More →</span>
    </Link>

  </div>
</section>


      {/* About Section */}
      <section className="about-section" id="about">
        <div className="about-content">
          <span>ABOUT QUEUE</span>

          <h2>
            Making Appointments Simple and Smart
          </h2>

          <p>
            Queue is a digital queue and appointment management
            system designed to reduce waiting time and improve
            service experiences. Users can select services,
            book appointments and receive token numbers online.
          </p>
        </div>

        <div className="about-features">
          <div>✓ Easy Online Booking</div>
          <div>✓ Digital Token Generation</div>
          <div>✓ Appointment Management</div>
          <div>✓ Time Saving Experience</div>
        </div>
      </section>

      {/* How It Works */}
      <section className="steps-section" id="how-it-works">
        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Book in 3 Simple Steps</h2>
        </div>

        <div className="steps-grid">

          <div className="step-card">
            <div>01</div>
            <h3>Select Service</h3>
            <p>
              Choose Banking, Healthcare or Education.
            </p>
          </div>

          <div className="step-card">
            <div>02</div>
            <h3>Book Appointment</h3>
            <p>
              Enter your details and select date and time.
            </p>
          </div>

          <div className="step-card">
            <div>03</div>
            <h3>Get Your Token</h3>
            <p>
              Receive your appointment confirmation and token.
            </p>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <h2>Ready to Save Your Time?</h2>

        <p>
          Start booking your appointments with Queue today.
        </p>

        <a href="#services" className="primary-button">
          Get Started →
        </a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>Queue</h2>

        <p>
          Smart Digital Queue & Appointment Management System
        </p>

        <p>
          © 2026 Queue. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;