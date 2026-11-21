import WorkGrid from "../WorkGrid/WorkGrid";
import type { Project } from "../../worksData";

export default function ProjectPage({ project }: { project: Project }) {
  return (
    <div className="project-page">
      <h1 className="project-title">{project.title}</h1>
      <WorkGrid works={project.works} />
    </div>
  );
}
