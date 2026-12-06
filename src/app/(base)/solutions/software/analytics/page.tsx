// src/app/(base)/solutions/software/analytics/page.tsx
import SolutionPage from "@/components/solutions/software/SolutionPage";
import { solutionMetadata } from "@/data/solutions/software";

export const metadata = solutionMetadata("analytics");

export default function Page() {
    return <SolutionPage slug="analytics" />;
}