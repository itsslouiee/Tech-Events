"use client";

import { useState, useRef, useEffect } from "react";
import EventCard from "./EventCard";
import { getTrendingEvents } from "../../api/eventApi";

function PopularEventsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getTrendingEvents();
        console.log("Trending Events Data:", data);
        setEvents(data);
      } catch (err) {
        console.error("Error fetching trending events:", err);
        setError("Failed to load trending events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const scrollPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const scrollNext = () => {
    if (currentIndex < 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      const scrollAmount =
        (containerRef.current.scrollWidth / 2) * currentIndex;
      containerRef.current.scrollTo({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  }, [currentIndex]);

  if (loading) {
    return (
      <section className="home-section popular-events">
        <div className="home-container">
          <div className="home-section-header">
            <h2 className="home-section-title">Most Popular Events</h2>
            <p className="home-section-description">
              Discover the hottest tech events happening right now!
            </p>
          </div>
          <div className="home-loading">Loading...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="home-section popular-events">
        <div className="home-container">
          <div className="home-section-header">
            <h2 className="home-section-title">Most Popular Events</h2>
            <p className="home-section-description">
              Discover the hottest tech events happening right now!
            </p>
          </div>
          <div className="home-error">{error}</div>
        </div>
      </section>
    );
  }

  if (!events || events.length === 0) {
    return (
      <section className="home-section popular-events">
        <div className="home-container">
          <div className="home-section-header">
            <h2 className="home-section-title">Most Popular Events</h2>
            <p className="home-section-description">
              Discover the hottest tech events happening right now!
            </p>
          </div>
          <div className="home-no-data">No events available at the moment</div>
        </div>
      </section>
    );
  }

  return (
    <section className="home-section popular-events">
      <div className="home-container">
        <div className="home-section-header">
          <h2 className="home-section-title">Most Popular Events</h2>
          <p className="home-section-description">
            Discover the hottest tech events happening right now!
          </p>
        </div>

        <div className="home-events-container" ref={containerRef}>
          {events.map((event) => (
            <EventCard
              key={event._id}
              event={{
                _id: event._id,
                title: event.name,
                deadline: event.deadline,
                startDate: event.startDate,
                endDate: event.endDate,
                location: event.location,
                prize: event.prize,
                image: event.eventLogo,
                logo: event.organizerLogo,
                category: event.category,
              }}
            />
          ))}
        </div>

        <div className="home-controls-container">
          <div className="home-controls-center">
            <button
              className="home-carousel-button prev-button"
              onClick={scrollPrev}
              disabled={currentIndex === 0}
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <div className="home-progress-track">
              <div
                className="home-progress-indicator"
                style={{
                  width: "50%",
                  transform: `translateX(${currentIndex * 100}%)`,
                }}
              ></div>
            </div>
            <button
              className="home-carousel-button next-button"
              onClick={scrollNext}
              disabled={currentIndex >= 1}
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
          <a href="/events#filters" className="home-see-more-link">
            see more <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </section>
  );
}

export default PopularEventsSection;
