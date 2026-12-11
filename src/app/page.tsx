import { PortfolioExperience } from "@/components/PortfolioExperience";
import { fallbackArtworks } from "@/lib/fallbackData";

export default function HomePage() {
  return <PortfolioExperience initialArtworks={fallbackArtworks} />;
}
