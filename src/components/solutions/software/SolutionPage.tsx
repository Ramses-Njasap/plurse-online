// src/components/solution-pages/SolutionPage.tsx
// The page template. Give it a slug, it assembles the sections from the content file.

import { notFound } from "next/navigation";
import { getSolution } from "@/data/solutions/software";
import Footer from "@/components/Footer";
import SolutionHero from "./SolutionHero";
import SolutionSteps from "./SolutionSteps";
import FeatureSplit from "./FeatureSplit";
import BenefitsGrid from "./BenefitsGrid";
import RelatedSolutions from "./RelatedSolutions";
import SolutionNav from "./SolutionNav";
import SolutionCTA from "./SolutionCTA";

export default function SolutionPage({ slug }: { slug: string }) {
    const content = getSolution(slug);
    if (!content) notFound();

    return (
        <main style={{ background: "var(--background)" }}>
            <SolutionHero content={content} />
            <SolutionSteps overview={content.overview} />

            {content.features.map((feature, i) => (
                <FeatureSplit
                    key={feature.eyebrow}
                    {...feature}
                    reverse={i % 2 === 1}
                    tone={i % 2 === 0 ? "background" : "surface"}
                />
            ))}

            <BenefitsGrid benefits={content.benefits} />
            <RelatedSolutions hrefs={content.related} />
            <SolutionNav slug={content.slug} />
            <SolutionCTA content={content} />
            <Footer />
        </main>
    );
}