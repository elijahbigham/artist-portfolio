import type { Project } from "../../worksData";
import { Link } from "react-router";
import "./Project.scss";

export default function Project({ project }: { project: Project }) {
  return (
    <Link
      className="project"
      to={`/projects/${project.slug}`}
      aria-label={`${project.title} ${project ? "- " + project.title : ""}`}
    >
      <img
        src={project.cover}
        alt={project.title}
        loading="lazy"
        style={{ objectPosition: project.coverPosition || "top" }}
      />
      <div className="project-title-overlay">{project && project.title}</div>
    </Link>
  );
}
