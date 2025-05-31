import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Force scroll to top on route change
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // Use 'instant' instead of 'smooth' for immediate effect
    });
  }, [pathname]);

  return null; // This component doesn't render anything
}

export default ScrollToTop;
