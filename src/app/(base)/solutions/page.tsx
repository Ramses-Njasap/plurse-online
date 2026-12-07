// src/app/(base)/solutions/page.tsx

import type { Metadata } from "next";
import Solutions from "@/components/solutions/overview";

export const metadata: Metadata = {
    title: "Solutions — Plurse",
    description:
        "Software to run your business, knowledge to improve it, support to expand it and a path to capital. Everything Plurse offers, and who it is for.",
};

export default function Page() {
    return <Solutions />;
}