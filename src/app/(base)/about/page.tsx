// src/app/about/page.tsx
import AboutPage from "@/components/about";

export const metadata = {
    title: "About — Plurse",
    description:
        "Plurse helps African businesses grow: software to run them, knowledge and community to grow them, and a path to opportunity.",
};

const Page = () => {
    return <AboutPage />;
};

export default Page;