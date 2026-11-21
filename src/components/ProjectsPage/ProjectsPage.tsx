import type { Project } from "../../worksData";
import ProjectGrid from "../ProjectGrid/ProjectGrid";

export default function ProjectsPage({ projects }: { projects: Project[] }) {
  return <ProjectGrid projects={projects} />;
}
