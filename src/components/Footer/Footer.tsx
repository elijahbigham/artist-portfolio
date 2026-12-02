import "./Footer.scss";
import { NavLink } from "react-router";
import { portfolioPages } from "../../worksData";

export default function Footer() {
  return (
    <footer>
      <div className="content-width">
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          {portfolioPages.map((page) => (
            <NavLink key={page.slug} to={`/${page.slug}`}>
              {page.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
