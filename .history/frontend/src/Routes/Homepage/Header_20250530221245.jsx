"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLocation } from "react-router-dom";

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Force re-render on route changes
  useEffect(() => {
    console.log("[Header] Route changed to:", location.pathname);
    console.log("[Header] Current auth state:", { isAuthenticated, loading });
  }, [location.pathname, isAuthenticated, loading]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      let headerOffset = 80;
      if (sectionId === "categories") headerOffset -= 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    }
  };

  const handlePostEvent = (e) => {
    if (!isAuthenticated) {
      e.preventDefault();
      window.location.href = "/login";
    }
  };

  if (loading) {
    console.log("[Header] Loading state is true, returning null");
    return null;
  }

  console.log("[Header] Rendering with auth state:", { isAuthenticated });

  return (
    <>
      <header className="header">
        <div className="logo">
          <a href="/">
            <img
              src="/images/Logo.png"
              alt="TechEvents Logo"
              className="logo-image"
            />
          </a>
        </div>

        <nav className="main-nav">
          <a href="/events" className="nav-link">
            Events
          </a>
          <a
            href="#categories"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("categories");
            }}
            className="nav-link"
          >
            Categories
          </a>
          <a
            href="#footer"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("footer");
            }}
            className="nav-link"
          >
            About
          </a>
        </nav>

        <div className="header-right">
          <div className="cta-button">
            <a
              href={isAuthenticated ? "/form" : "/login"}
              className="button primary-button"
              onClick={handlePostEvent}
            >
              Post An Event
            </a>
          </div>

          {isAuthenticated && (
            <a href="/profile" className="user-profile">
              <img
                src="/images/avatar.png"
                alt="User Profile"
                className="profile-image"
              />
            </a>
          )}
        </div>

        <div className="mobile-menu-toggle" onClick={toggleMobileMenu}>
          <i className="fas fa-bars"></i>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "active" : ""}`}>
        <a href="/events" className="mobile-nav-link">
          Events
        </a>
        <a
          href="#categories"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("categories");
          }}
          className="mobile-nav-link"
        >
          Categories
        </a>
        <a
          href="#footer"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("footer");
          }}
          className="mobile-nav-link"
        >
          About
        </a>
        <a
          href={isAuthenticated ? "/form" : "/login"}
          className="mobile-nav-link cta"
          onClick={handlePostEvent}
        >
          Post An Event
        </a>
      </div>
    </>
  );
}

export default Header;
