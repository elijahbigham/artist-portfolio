import type { Project as ProjectData } from "../../worksData";
import Project from "../Project/Project";
import "../WorkPage/WorkPage.scss";
import "./ProjectGrid.scss";

export default function ProjectGrid({ projects }: { projects: ProjectData[] }) {
  return (
    <div className={`project-grid`}>
      {projects.map((project) => (
        <Project key={project.title} project={project} />
      ))}
    </div>
  );
}
