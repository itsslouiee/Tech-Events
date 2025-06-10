import React, { useState, useEffect } from 'react';
import { FaChevronDown } from 'react-icons/fa';

const ScrollIndicator = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let timeoutId;
    
    const handleScroll = () => {
      // Clear any existing timeout
      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      // If we're near the top, show immediately
      if (window.scrollY < 50) {
        setIsVisible(true);
        return;
      }

      // If we're scrolling down, hide immediately
      if (window.scrollY > 100) {
        setIsVisible(false);
        return;
      }

      // Add a small delay before showing again when scrolling up
      timeoutId = setTimeout(() => {
        setIsVisible(window.scrollY <= 100);
      }, 150);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  const scrollToLatestEvents = () => {
    const recentEventsSection = document.querySelector('.recent-events');
    if (recentEventsSection) {
      const headerHeight = 60; // Adjust this value based on your header height
      const sectionTop = recentEventsSection.offsetTop - headerHeight;
      
      window.scrollTo({
        top: sectionTop,
        behavior: 'smooth'
      });
    }
  };

  if (!isVisible) return null;

  return (
    <div className="scroll-indicator" onClick={scrollToLatestEvents}>
      <div className="scroll-arrow">
        <FaChevronDown />
      </div>
    </div>
  );
};

export default ScrollIndicator; 