// src/components/solutions/overview/index.tsx
// The /solutions page: every solution Plurse offers, not only the software.
// Driven by "@/data/nav/solutions" (what exists) and "@/data/solutions/overview" (the story).

import { SOLUTION_CATEGORIES } from "@/data/nav/solutions";
import { CHAPTERS } from "@/data/solutions/overview";
import Footer from "@/components/Footer";
import OverviewHero from "./OverviewHero";
import Manifesto from "./Manifesto";
import Chapter from "./Chapter";
import AudienceExplorer from "./AudienceExplorer";
import OverviewCTA from "./OverviewCTA";

export default function SolutionsOverview() {
  return (
    <main style={{ background: "var(--background)" }}>
      <OverviewHero />
      <Manifesto />

      {SOLUTION_CATEGORIES.map((category, index) => {
        const chapter = CHAPTERS[category.id];
        if (!chapter) return null;   // a category with no story yet is simply skipped
        return <Chapter key={category.id} category={category} chapter={chapter} index={index} />;
      })}

      <AudienceExplorer />
      <OverviewCTA />
      <Footer />
    </main>
  );
}