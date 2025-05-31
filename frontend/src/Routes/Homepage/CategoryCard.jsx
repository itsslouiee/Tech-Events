import { useNavigate } from "react-router-dom";

function CategoryCard({ category }) {
  const navigate = useNavigate();

  // Map plural category names to their singular forms
  const getSingularCategory = (pluralCategory) => {
    const categoryMap = {
      "Hackathons": "Hackathon",
      "CTFs": "CTF",
      "Datathons": "Datathon",
      "Conferences": "Conference",
      "Bootcamps": "Bootcamp",
      "Startup & Innovation Events": "Startup & Innovation",
      "Coding Competitions": "Coding Competition"
    };
    return categoryMap[pluralCategory] || pluralCategory;
  };

  const handleClick = () => {
    const singularCategory = getSingularCategory(category.title);
    navigate(`/events?category=${encodeURIComponent(singularCategory)}#filters`);
  };

  return (
    <div className="home-category-card" onClick={handleClick} style={{ cursor: 'pointer' }}>
      <img src={category.imageUrl} alt={category.title} className="home-category-image" />
      <div className="home-category-overlay"></div>
      <div className="home-category-content">
        <h3 className="home-category-title">{category.title}</h3>
        <div>
          <p className="home-category-description">{category.description}</p>
          <p className="home-click-for-more">Click for more</p>
        </div>
      </div>
    </div>
  )
}

export default CategoryCard
  