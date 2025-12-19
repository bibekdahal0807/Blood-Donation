import { Link } from "react-router-dom"
import "./LandingPage.css"

const LandingPage = () => {
  return (
    <div className="landing">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-brand">
          <div className="brand-icon">
            <img src="/blood-drop-icon.png" alt="Blood Drop" />
          </div>
          <span className="brand-name">Blood Deft</span>
        </div>
        <div className="nav-links">
          <Link to="/login" className="nav-signin">Sign In</Link>
          <Link to="/register" className="nav-signup">Sign Up</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              Save Lives,
              <br />
              Donate Blood!
            </h1>
            <p>
              Join our community of life-savers. Every donation can save up to three lives. 
              Make a difference today by donating blood or finding the blood you need.
            </p>
            <div className="hero-buttons">
              <Link to="/register" className="btn-donate">
                Donate Blood
                <span className="btn-arrow">→</span>
              </Link>
              <Link to="/register" className="btn-receive">
                Find Blood
                <span className="btn-arrow">→</span>
              </Link>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <div className="hero-image-frame">
              <img src="/person-donating-blood.jpg" alt="Person donating blood" className="hero-image" />
            </div>
          </div>
        </div>
      </section>

      {/* Curved Section */}
      <section className="curved-section">
        <div className="curved-content">
          <div className="curved-text">
            <h2>Connecting donors with those in need</h2>
            <p>
              Our platform has facilitated thousands of life-saving blood donations. 
              Join our mission to ensure no one goes without the blood they need.
            </p>
          </div>
          <div className="curved-btn-wrapper">
            <Link to="/register" className="btn-donate-white">
              Join Us Today
              <span className="btn-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process">
        <h2>How It Works</h2>
        <p className="process-subtitle">
          Simple steps to donate blood and save lives. Our streamlined process makes it easy and safe for everyone.
        </p>

        <div className="steps">
          <div className="step">
            <div className="step-number step-purple">1</div>
            <h4>Registration</h4>
            <p>Create your account and complete your donor profile with basic health information.</p>
          </div>

          <div className="step">
            <div className="step-number step-yellow">2</div>
            <h4>Screening</h4>
            <p>Quick health screening to ensure you're eligible to donate blood safely.</p>
          </div>

          <div className="step">
            <div className="step-number step-mint">3</div>
            <h4>Donation</h4>
            <p>Safe and comfortable blood donation process with trained medical professionals.</p>
          </div>

          <div className="step">
            <div className="step-number step-peach">4</div>
            <h4>Refreshment</h4>
            <p>Relax and enjoy refreshments while your body recovers from the donation.</p>
          </div>
        </div>
      </section>

      {/* Campaigns Section */}
      <section className="campaigns">
        <div className="campaigns-header">
          <h2>Our campaigns</h2>
          <p>Encourage new donors to blood. We have total donor centers and visit thousands of other venues on various occasions.</p>
        </div>

        <div className="campaign-cards">
          <div className="campaign-card">
            <img src="/world-donor-day.png" alt="World blood donors day" className="campaign-image" />
            <div className="campaign-content">
              <div className="campaign-date">
                <span className="date-icon">📅</span>
                14 June, 2025
              </div>
              <h4>World blood donors day</h4>
              <p>Join us in celebrating World Blood Donor Day with a special donation drive to honor voluntary blood donors worldwide.</p>
              <div className="campaign-location">
                <span className="location-icon">📍</span>
                Kathmandu, Nepal
              </div>
            </div>
          </div>

          <div className="campaign-card">
            <img src="/donate-peace.png" alt="Donation feel real peace" className="campaign-image" />
            <div className="campaign-content">
              <div className="campaign-date">
                <span className="date-icon">📅</span>
                17 June, 2025
              </div>
              <h4>Donation feel real peace</h4>
              <p>Experience the inner peace that comes from saving lives. Every donation brings hope and healing to those in need.</p>
              <div className="campaign-location">
                <span className="location-icon">📍</span>
                Bhaktapur, Nepal
              </div>
            </div>
          </div>

          <div className="campaign-card">
            <img src="/o-pov-donor.png" alt="O+ve blood donors needed" className="campaign-image" />
            <div className="campaign-content">
              <div className="campaign-date">
                <span className="date-icon">📅</span>
                24 June, 2025
              </div>
              <h4>O+ve blood donors needed</h4>
              <p>Urgent need for O positive blood donors. Your donation can help save multiple lives in emergency situations.</p>
              <div className="campaign-location">
                <span className="location-icon">📍</span>
                Lalitpur, Nepal
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-column">
            <h4>About Blood Deft</h4>
            <p>A life-saving blood donation platform connecting donors with those in need. Every donation saves lives and makes a difference in our community.</p>
            <div className="social-icons">
              <span className="social-icon">🌐</span>
              <span className="social-icon">🐦</span>
              <span className="social-icon">❤️</span>
            </div>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/register">Donate Blood</Link></li>
              <li><Link to="/register">Find Blood</Link></li>
              <li><a href="#" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>About Us</a></li>
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/register">Sign Up</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Contact Us</h4>
            <div className="contact-info">
              <p>bibekdahal0807.com</p>
              <p>muraridahal.2024cse@sece.ac.in</p>
              <p>+977 9861490869</p>
              <p>Emergency: 100-BLOOD</p>
            </div>
          </div>

          <div className="footer-column">
            <h4>Stay Updated</h4>
            <p>Subscribe to receive updates about blood drives, donation opportunities, and life-saving stories from our community.</p>
            
          </div>
        </div>


      </footer>
    </div>
  )
}

export default LandingPage
