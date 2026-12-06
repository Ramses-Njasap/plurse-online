// src/app/(base)/solutions/software/automation/page.tsx
import SolutionPage from "@/components/solutions/software/SolutionPage";
import { solutionMetadata } from "@/data/solutions/software";

export const metadata = solutionMetadata("automation");

export default function Page() {
    return <SolutionPage slug="automation" />;
}