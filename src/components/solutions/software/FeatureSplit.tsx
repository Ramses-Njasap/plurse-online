// src/components/solution-pages/FeatureSplit.tsx
// One feature: text and checklist on one side, an illustrative panel on the other.

import type { SolutionContent } from "@/data/solutions/software/types";
import { VISUALS } from "./visuals";
import { VisualFrame } from "./visuals/primitives";
import SectionHeading from "./SectionHeading";
import CheckList from "./CheckList";

type Feature = SolutionContent["features"][number];

interface Props extends Feature {
    reverse?: boolean;
    tone?: "background" | "surface";
}

export default function FeatureSplit({ eyebrow, title, accent, body, points, visual, reverse = false, tone = "background" }: Props) {
    const Visual = VISUALS[visual];

    return (
        <section
            className="relative z-10 px-5 sm:px-8 py-20 sm:py-28"
            style={{ background: `var(--${tone})`, borderTop: "1px solid var(--border)" }}
        >
            <div className="max-w-6xl mx-auto grid gap-12 md:gap-20 items-center md:grid-cols-2">
                <div className={reverse ? "md:order-2" : ""}>
                    <SectionHeading eyebrow={eyebrow} title={title} accent={accent} size="md" />
                    <p className="text-[15.5px] leading-[1.8] mt-6 mb-8" style={{ color: "var(--text-muted)" }}>
                        {body}
                    </p>
                    <CheckList items={points} />
                </div>

                <div className={reverse ? "md:order-1" : ""}>
                    <VisualFrame>
                        <Visual />
                    </VisualFrame>
                </div>
            </div>
        </section>
    );
}