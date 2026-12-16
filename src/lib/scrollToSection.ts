import { useLocation, useNavigate } from "react-router-dom";

/** Scrolls to a home page section, going to the home page first when on another page. */
export const useScrollToSection = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (id: string) => {
    if (pathname !== "/") {
      navigate(id === "home" ? "/" : `/#${id}`, { viewTransition: true });
      return;
    }
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    // scroll-padding-top in index.css keeps the section clear of the header
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
};
