import React, { useState, useEffect } from 'react';
import { FaChevronDown } from 'react-icons/fa';

const ScrollIndicator: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToLatestEvents = () => {
    const eventsSection = document.querySelector('.home-events-container');
    if (eventsSection) {
      eventsSection.scrollIntoView({ behavior: 'smooth' });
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