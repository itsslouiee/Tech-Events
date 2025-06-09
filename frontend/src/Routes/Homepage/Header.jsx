"use client";

import { useState, useEffect } from "react";
import { getOrganizerProfile } from "../../services/organizerService";

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState(null);

  // Function to check authentication status
  const checkAuthStatus = () => {
    const token = localStorage.getItem("authToken");
    setIsLoggedIn(!!token);
    return !!token;
  };

  // Function to fetch profile data
  const fetchProfileData = async () => {
    try {
      const response = await getOrganizerProfile();
      if (response.success) {
        setUserProfile({
          organizerLogo: response.data.logo,
          name: response.data.organizationName,
          email: response.data.email,
        });
      }
    } catch (error) {
      console.error("Error fetching organizer profile:", error);
      setUserProfile(null);
    }
  };

  // Initial load and auth check
  useEffect(() => {
    if (checkAuthStatus()) {
      fetchProfileData();
    }
  }, []);

  // Listen for storage changes (for token updates)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'authToken') {
        if (e.newValue) {
          setIsLoggedIn(true);
          fetchProfileData();
        } else {
          setIsLoggedIn(false);
          setUserProfile(null);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Listen for custom auth event
  useEffect(() => {
    const handleAuthChange = () => {
      if (checkAuthStatus()) {
        fetchProfileData();
      } else {
        setUserProfile(null);
      }
    };

    window.addEventListener('authChange', handleAuthChange);
    return () => window.removeEventListener('authChange', handleAuthChange);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      let headerOffset = 80; // Height of your fixed header
      if (sectionId === "categories") headerOffset -= 70; // Scroll a bit further for categories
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
    if (!isLoggedIn) {
      e.preventDefault();
      window.location.href = "/login";
    }
  };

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
              href={isLoggedIn ? "/form" : "/login"}
              className="button primary-button"
              onClick={handlePostEvent}
            >
              Post An Event
            </a>
          </div>

          {isLoggedIn && userProfile && (
            <a href="/profile" className="user-profile">
              <img
                src={userProfile.organizerLogo || "/images/avatar.png"}
                alt={userProfile.name || "User Profile"}
                className="profile-image"
                onError={(e) => {
                  console.log("Image failed to load, using default avatar");
                  e.target.src = "/images/avatar.png";
                }}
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
          href={isLoggedIn ? "/form" : "/login"}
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
