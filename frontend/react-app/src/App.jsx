import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Header from "./Routers/Homepage/Header"
import HeroSection from "./Routers/Homepage/HeroSection"
import RecentEventsSection from "./Routers/Homepage/RecentEventsSection"
import CategoriesSection from "./Routers/Homepage/CategoriesSection"
import PopularEventsSection from "./Routers/Homepage/PopularEventsSection"
import TrendingOrganizersSection from "./Routers/Homepage/TrendingOrganizersSection"
import EventsPage from "./Routers/Events/EventsPage"
import Footer from "./Routers/Homepage/Footer"
import "./styles.css"

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={
              <>
                <HeroSection />
                <RecentEventsSection />
                <CategoriesSection />
                <PopularEventsSection />
                <TrendingOrganizersSection />
              </>
            } />
            <Route path="/events" element={<EventsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
