import { Link, NavLink } from "react-router";
import "./Navigation.scss";
import { portfolioPages } from "../../worksData";
export default function Navigation() {
  return (
    <nav>
      <Link to="/">Home</Link>
      {portfolioPages.map((page) => (
        <NavLink key={page.slug} to={`/${page.slug}`}>
          {page.label}
        </NavLink>
      ))}
      <Link to="/about">About</Link>
    </nav>
  );
}
