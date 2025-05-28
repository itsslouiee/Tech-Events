"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { MapPin, Calendar, Clock, ExternalLink, ArrowRight } from "lucide-react"

const EventCard = ({ event }) => {
  const navigate = useNavigate()
  const [imageError, setImageError] = useState(false);
  const [imageStatus, setImageStatus] = useState('loading');

  useEffect(() => {
    console.log('Event image data:', {
      hasImage: !!event?.image,
      hasLogo: !!event?.logo,
      image: event?.image,
      logo: event?.logo
    });
    
    const imageUrl = event?.image || event?.logo;
    if (imageUrl) {
      console.log('Using image URL:', imageUrl);
      const img = new Image();
      img.onload = () => {
        console.log('Image loaded successfully');
        setImageStatus('loaded');
      };
      img.onerror = () => {
        console.error('Image load error');
        setImageStatus('error');
        setImageError(true);
      };
      img.src = imageUrl;
    } else {
      console.log('No image URL found');
      setImageStatus('error');
    }
  }, [event?.image, event?.logo]);

  if (!event) return null

  const formattedDate = event.startDate
    ? new Date(event.startDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Date not specified"

  const handleViewEvent = (e) => {
    e.stopPropagation()
    // navigate(`/event/${event._id}`)
  }

  return (
    <div className="event-card" onClick={handleViewEvent}>
      {/* Event Image */}
      <div className="event-image-container">
        {imageStatus === 'loaded' ? (
          <img
            src={
              event?.image?.startsWith('http') ? event.image :
              event?.logo?.startsWith('http') ? event.logo :
              event?.image ? `/uploads/${event.image}` :
              event?.logo ? `/uploads/${event.logo}` :
              'https://via.placeholder.com/400x200?text=No+Image+Available'
            }
            alt={event.name || "Event"}
            className="event-image"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          />
        ) : imageStatus === 'error' ? (
          <div className="simple-no-image">
            No image available
          </div>
        ) : (
          <div className="image-loading">
            Loading...
          </div>
        )}
      </div>

      {/* Event Content */}
      <div className="event-card-content">
        <div className="event-card-header">
          <h3 className="event-title">{event.name || "Untitled Event"}</h3>
        </div>

        <div className="event-details">
          <div className="event-detail">
            <Calendar size={18} className="detail-icon" />
            <span className="detail-text">{formattedDate}</span>
          </div>

          {event.startTime && (
            <div className="event-detail">
              <Clock size={18} className="detail-icon" />
              <span className="detail-text">{event.startTime}</span>
            </div>
          )}

          <div className="event-detail">
            <MapPin size={18} className="detail-icon" />
            <span className="detail-text">
              {event.location || "Location not specified"}
            </span>
          </div>

          {event.description && <p className="event-description">{event.description}</p>}
        </div>

        <div className="event-actions">
          {event.registrationLink && (
            <a
              href={event.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="event-link"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={16} />
              Register
            </a>
          )}
          <button className="view-event-btn-new" onClick={handleViewEvent}>
            View Event
            <ArrowRight size={16} className="button-icon-right" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default EventCard