import "./Home.scss";
import PortfolioPage from "../../components/PortfolioPage/PortfolioPage";
import { categoryItems } from "../../worksData";

export default function HomePage() {
  return (
    <>
      <PortfolioPage items={categoryItems["fine-arts"]} />
    </>
  );
}
