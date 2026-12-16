import "./Home.scss";
import PortfolioPage from "../../components/PortfolioPage/PortfolioPage";
import { graphicDesignPage } from "../../worksData";

export default function HomePage() {
  return (
    <>
      <PortfolioPage
        items={graphicDesignPage.items}
        layout={graphicDesignPage.layout}
      />
    </>
  );
}
