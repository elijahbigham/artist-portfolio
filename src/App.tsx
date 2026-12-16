import { Route, Routes } from "react-router";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import "./App.scss";
import { portfolioPages, projects } from "./worksData";
import PortfolioPage from "./components/PortfolioPage/PortfolioPage";
import WorkDetail from "./pages/WorkDetail/WorkDetail";

function App() {
  return (
    <>
      <Header />

      <main className="content-width">
        <Routes>
          {portfolioPages.map((page) => (
            <Route
              key={page.slug}
              path={`/${page.slug}`}
              element={
                <PortfolioPage
                  items={page.items}
                  layout={page.layout}
                  hoverTitles={page.hoverTitles}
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
              element={
                <PortfolioPage title={project.title} items={project.works} />
              }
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
