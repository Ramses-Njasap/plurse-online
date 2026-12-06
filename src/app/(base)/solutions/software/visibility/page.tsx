// src/app/(base)/solutions/software/visibility/page.tsx
import SolutionPage from "@/components/solutions/software/SolutionPage";
import { solutionMetadata } from "@/data/solutions/software";

export const metadata = solutionMetadata("visibility");

export default function Page() {
    return <SolutionPage slug="visibility" />;
}