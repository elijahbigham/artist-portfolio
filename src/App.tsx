import { Route, Routes } from "react-router";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import "./App.scss";
import { categories, categoryItems, projects } from "./worksData";
import PortfolioPage from "./components/PortfolioPage/PortfolioPage";
import WorkDetail from "./pages/WorkDetail/WorkDetail";

function App() {
  return (
    <>
      <Header />

      <main className="content-width">
        <Routes>
          {categories.map((category) => (
            <Route
              key={category.value}
              path={`/${category.value}`}
              element={
                <PortfolioPage
                  items={categoryItems[category.value]}
                  layout={category.value === "graphic-design" ? "grid" : "masonry"}
                />
              }
            />
          ))}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          {projects.map((project) => (
            <Route
              key={project.slug}
              path={`/projects/${project.slug}`}
              element={<PortfolioPage title={project.title} items={project.works} />}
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
