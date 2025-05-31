function Footer() {
    return (
      <footer className="home-footer" id="footer">
        <div className="home-container">
          <div className="home-footer-content">
            <div className="home-about-section">
              <h2 className="home-footer-title">About Us :</h2>
              <p className="home-footer-text">
                Welcome to TechEvents – Never miss another tech event again! We connect Algeria's tech community with all the upcoming tech events, from hackathons to test your skills, CTFs for security enthusiasts, AI-powered datathons, startup competitions for aspiring entrepreneurs, and even conferences to learn from industry experts
                <a href="/admin/login" className="home-footer-link">.</a>
              </p>
            </div>
  
            <div className="home-contact-section">
              <h2 className="home-footer-title">Contact Us :</h2>
              <p className="home-footer-text">techeventsofficial@gmail.com</p>
            </div>
  
            <div className="home-social-links">
              <a href="https://facebook.com" className="home-social-link">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://instagram.com" className="home-social-link">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://linkedin.com" className="home-social-link">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
  
            <div className="home-copyright">
              <p>©2025 TechEvent. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    )
  }
  
  export default Footer
  