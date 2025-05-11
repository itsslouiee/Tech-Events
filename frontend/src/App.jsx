import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Header from "./Routes/Homepage/Header"
import HeroSection from "./Routes/Homepage/HeroSection"
import RecentEventsSection from "./Routes/Homepage/RecentEventsSection"
import CategoriesSection from "./Routes/Homepage/CategoriesSection"
import PopularEventsSection from "./Routes/Homepage/PopularEventsSection"
import TrendingOrganizersSection from "./Routes/Homepage/TrendingOrganizersSection"
import EventsPage from "./Routes/Events/EventsPage"
import Footer from "./Routes/Homepage/Footer"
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
