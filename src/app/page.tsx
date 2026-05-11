import { PortfolioTemplate } from "../components/PortfolioTemplate";
import { portfolio } from "../data/portfolio";

export default function HomePage() {
  return <PortfolioTemplate data={portfolio} />;
}
