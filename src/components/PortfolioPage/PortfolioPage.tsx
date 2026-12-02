import type { PortfolioItem } from "../../worksData";
import Project from "../Project/Project";
import Work from "../Work/Work";
import "./PortfolioPage.scss";

export default function PortfolioPage({
  items,
  title,
  layout = "masonry",
}: {
  items: PortfolioItem[];
  title?: string;
  layout?: "masonry" | "grid";
}) {
  return (
    <div>
      {title && <h1 className="project-title">{title}</h1>}
      <div className={`portfolio-grid portfolio-grid--${layout}`}>
        {items.map((item) =>
          "works" in item ? (
            <Project key={`project-${item.slug}`} project={item} />
          ) : (
            <Work key={`work-${item.slug}`} work={item} />
          ),
        )}
      </div>
    </div>
  );
}
