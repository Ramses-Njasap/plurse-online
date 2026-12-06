// src/app/(base)/solutions/software/marketing/page.tsx
import SolutionPage from "@/components/solutions/software/SolutionPage";
import { solutionMetadata } from "@/data/solutions/software";

export const metadata = solutionMetadata("marketing");

export default function Page() {
    return <SolutionPage slug="marketing" />;
}