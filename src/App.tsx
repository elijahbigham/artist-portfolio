import { Route, Routes } from "react-router";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import "./App.scss";
import { categories, graphicDesignProjects } from "./worksData";
import WorkPage from "./components/WorkPage/WorkPage";
import ProjectsPage from "./components/ProjectsPage/ProjectsPage";
import ProjectPage from "./components/ProjectPage/ProjectPage";
import WorkDetail from "./pages/WorkDetail/WorkDetail";

function App() {
  return (
    <>
      <Header />

      <main className="content-width">
        <Routes>
          <Route
            path="/graphic-design"
            element={<ProjectsPage projects={graphicDesignProjects} />}
          />
          {categories.map((category) => {
            if (category.value === "graphic-design") return null;
            return (
              <Route
                key={category.value}
                path={`/${category.value}`}
                element={<WorkPage categories={[category]} />}
              />
            );
          })}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          {graphicDesignProjects.map((project) => (
            <Route
              key={project.slug}
              path={`/projects/${project.slug}`}
              element={<ProjectPage project={project} />}
            />
          ))}
          <Route path="/works/:workSlug" element={<WorkDetail />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
