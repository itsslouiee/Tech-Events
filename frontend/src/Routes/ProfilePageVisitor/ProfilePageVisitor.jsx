"use client"

import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import "./ProfilePageVisitor.css"
import {
  Mail,
  MapPin,
  Globe,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  ExternalLink,
  X,
  Calendar,
  Clock,
  LocateIcon as LocationIcon,
  ArrowRight,
} from "lucide-react"
import { getPublicOrganizerProfile, getPublicEvents } from "../../services/organizerService"
import EventCard from "../ProfilePage/EventCard"
import { API_BASE_URL } from "../../api/config"

function ProfilePageVisitor() {
  const { organizerId } = useParams()
  const [activeTab, setActiveTab] = useState("about")
  const [organizer, setOrganizer] = useState(null)
  const [events, setEvents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showFullImage, setShowFullImage] = useState(false)
  const [fullImageSrc, setFullImageSrc] = useState("")

  // Fetch organizer data
  useEffect(() => {
    const fetchData = async () => {
      if (!organizerId) {
        setError("No organizer ID provided")
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        setError(null)
        // Fetch organizer profile and events separately
        const [profileRes, eventsRes] = await Promise.all([
          getPublicOrganizerProfile(organizerId),
          getPublicEvents(organizerId)
        ])

        if (profileRes?.success) {
          setOrganizer(profileRes.data.organizerInfo)
          setEvents(profileRes.data.events)
          console.log('Profile data fetched:', { 
            organizer: profileRes.data.organizerInfo,
            events: profileRes.data.events
          })
        } else {
          setError(profileRes?.error || "Failed to fetch organizer data")
          console.error('Error fetching profile:', profileRes?.error)
        }

        // Helper to fetch about info safely
        const safeFetchAbout = async (organizerId) => {
          try {
            const res = await fetch(`${API_BASE_URL}/public/organizer/${organizerId}/about`)
            if (!res.ok) {
              throw new Error(`HTTP error! status: ${res.status}`)
            }
            return res.json()
          } catch (error) {
            console.error('Error fetching about info:', error)
            return { success: true, data: {} }
          }
        };

        const aboutResponse = await safeFetchAbout(organizerId);

        if (aboutResponse?.success && aboutResponse?.data) {
          const aboutData = aboutResponse.data;
          if (
            aboutData.email || aboutData.phone || aboutData.website || aboutData.socialMedia
          ) {
            let organizerInfo = { ...profileRes.data.organizerInfo }
            organizerInfo = {
              ...organizerInfo,
              email: aboutData.email,
              phone: aboutData.phone,
              website: aboutData.website,
              socialMedia: aboutData.socialMedia
            }
            setOrganizer(organizerInfo)
          }
        } else {
          console.error('About info fetch failed:', aboutResponse?.error)
        }
        
        // Handle profile error if not already handled
        if (!profileRes?.success) {
          throw new Error(profileRes?.error || "Failed to load organizer profile")
        }

        // We're already setting events from profileRes.data.events above, no need to check eventsResponse
      } catch (err) {
        console.error("Error fetching data:", err)
        setError(err.message || "Error loading profile data. The profile may be private or not found.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [organizerId])

  const openFullImage = (src) => {
    if (!src) return
    setFullImageSrc(src)
    setShowFullImage(true)
  }

  if (isLoading) {
    return (
      <div className="profile-page-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading organizer profile...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="profile-page-container">
        <div className="error-message">
          <p>{error}</p>
          <p>Please check the URL or try again later.</p>
        </div>
      </div>
    )
  }

  if (!organizer) {
    return (
      <div className="profile-page-container">
        <div className="not-found">
          <p>Organizer not found.</p>
          <p>The requested profile doesn't exist or isn't publicly available.</p>
        </div>
      </div>
    )
  }

  // Format events data to match the EventCard component's expected structure
  const formattedEvents = events.map((event) => ({
    _id: event._id,
    eventName: event.name || event.eventName || "Event",
    startDate: event.startDate,
    startTime: event.startTime,
    logo: event.image ? (event.image.startsWith('/') ? `${API_BASE_URL}${event.image}` : event.image) : 
           event.thumbnail ? (event.thumbnail.startsWith('/') ? `${API_BASE_URL}${event.thumbnail}` : event.thumbnail) : 
           "https://picsum.photos/800/400", // Fallback to placeholder if no image is available
    locationType: event.locationType || "Physical",
    city: event.city || event.location || "Location not specified",
    description: event.description || "No description available",
    status: "approved", // Set to approved since this is a public view
    registrationLink: event.registrationLink
  }))

  return (
    <div className="profile-visitor-container">
      {/* Profile Header */}
      <div className="profile-visitor-header">
        <div
          className="profile-logo"
          onClick={() => openFullImage(organizer.logo)}
          style={{ cursor: organizer.logo ? "pointer" : "default" }}
        >
          {organizer.logo ? (
            <img src={organizer.logo || "/placeholder.svg"} alt={`${organizer.organizationName || "Organizer"} Logo`} />
          ) : (
            <div className="logo-placeholder">{organizer.organizationName?.charAt(0) || "O"}</div>
          )}
        </div>
        <div className="profile-info">
          <div className="profile-name">
            <h1>{organizer.organizationName || "Organization"}</h1>
          </div>
          <div className="profile-details">
            {organizer.location && (
              <div className="profile-detail">
                <MapPin size={14} />
                <span>{organizer.location}</span>
              </div>
            )}
            {organizer.email && (
              <div className="profile-detail">
                <Mail size={14} />
                <span>{organizer.email}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <div className="tabs">
          <button className={`tab ${activeTab === "events" ? "active" : ""}`} onClick={() => setActiveTab("events")}>
            Events
          </button>
          <button className={`tab ${activeTab === "about" ? "active" : ""}`} onClick={() => setActiveTab("about")}>
            About
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* About Tab */}
          {activeTab === "about" && (
            <div className="about-container">
              <div className="about-section">
                <h2>Description</h2>
                <hr />
                <div className="about-content">
                  <p>{organizer.description || "No description available."}</p>
                </div>
              </div>

              <div className="about-section">
                <h2>Contact Information</h2>
                <hr />
                <div className="contact-info">
                  {organizer.email && (
                    <div className="contact-item">
                      <Mail size={20} className="contact-icon" />
                      <span>{organizer.email}</span>
                    </div>
                  )}
                  {organizer.phone && (
                    <div className="contact-item">
                      <Phone size={20} className="contact-icon" />
                      <span>{organizer.phone}</span>
                    </div>
                  )}
                  {organizer.website && (
                    <div className="contact-item">
                      <Globe size={20} className="contact-icon" />
                      <a
                        href={organizer.website.startsWith("http") ? organizer.website : `https://${organizer.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="website-link"
                      >
                        {organizer.website}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {(organizer.socialMedia?.facebook ||
                organizer.socialMedia?.instagram ||
                organizer.socialMedia?.linkedin) && (
                <div className="about-section">
                  <h2>Social Media</h2>
                  <hr />
                  <div className="social-links">
                    {organizer.socialMedia.facebook && (
                      <a
                        href={organizer.socialMedia.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-link"
                        aria-label="Facebook"
                      >
                        <Facebook size={24} />
                      </a>
                    )}
                    {organizer.socialMedia.instagram && (
                      <a
                        href={organizer.socialMedia.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-link"
                        aria-label="Instagram"
                      >
                        <Instagram size={24} />
                      </a>
                    )}
                    {organizer.socialMedia.linkedin && (
                      <a
                        href={organizer.socialMedia.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-link"
                        aria-label="LinkedIn"
                      >
                        <Linkedin size={24} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Events Tab */}
          {activeTab === "events" && (
            <div className="events-container">
              {events.length > 0 ? (
                <div className="events-list">
                  {events
                    .map((event, index) => {
                      console.log('Event data:', {
                        id: event._id,
                        name: event.name,
                        image: event.image,
                        thumbnail: event.thumbnail
                      });
                      return <EventCard key={event._id} event={event} />;
                    })}
                </div>
              ) : (
                <div className="no-events">
                  <p>This organizer has not created any events yet.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Full Image Modal */}
      {showFullImage && (
        <div className="image-modal-overlay" onClick={() => setShowFullImage(false)}>
          <div className="image-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowFullImage(false)} aria-label="Close image">
              <X size={24} />
            </button>
            <img src={fullImageSrc || "/placeholder.svg"} alt="Full size" className="modal-image" />
          </div>
        </div>
      )}
    </div>
  )
}

export default ProfilePageVisitor