import "./Home.scss";
import PortfolioPage from "../../components/PortfolioPage/PortfolioPage";
import { fineArtsPage } from "../../worksData";

export default function HomePage() {
  return (
    <>
      <PortfolioPage items={fineArtsPage.items} layout={fineArtsPage.layout} />
    </>
  );
}
