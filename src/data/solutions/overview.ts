// src/data/solutions/overview.ts
// Copy for the /solutions overview page.
// Category names, items and "coming soon" flags come from "@/data/nav/solutions",
// so the menu and this page can never disagree. This file only adds the story:
// why each solution exists and what it does for each kind of person on the platform.

export type AudienceId = "owners" | "partners" | "newcomers" | "enthusiasts" | "investors";

export interface AudienceInfo {
    id: AudienceId;
    label: string;
    tagline: string;
    intro: string;
    cta: { label: string; href: string };
}

export const AUDIENCES: AudienceInfo[] = [
    {
        id: "owners",
        label: "Business owners",
        tagline: "Running a business today",
        intro:
            "Whether you run a shop, a clinic or a growing company, Plurse helps you see clearly, learn faster and reach further.",
        cta: { label: "Get started", href: "/signup" },
    },
    {
        id: "partners",
        label: "Channel Partners",
        tagline: "Distributing Plurse",
        intro:
            "Partners introduce businesses to Plurse and distribute Access Keys. The wider the platform grows, the more you can offer the businesses you serve.",
        cta: { label: "Read the partner agreement", href: "/policies/channel-partner-agreement" },
    },
    {
        id: "newcomers",
        label: "Aspiring entrepreneurs",
        tagline: "Starting out",
        intro:
            "Have an idea, or just starting? Plurse helps you begin with good habits, real knowledge and people who have been there.",
        cta: { label: "Get started", href: "/signup" },
    },
    {
        id: "enthusiasts",
        label: "Business enthusiasts",
        tagline: "Curious about business",
        intro:
            "You do not need a business to belong. Learn from real stories, follow how businesses grow and join the conversation.",
        cta: { label: "Tell us what you want to learn", href: "/contact" },
    },
    {
        id: "investors",
        label: "Investors and partners",
        tagline: "Backing businesses",
        intro:
            "Plurse aims to help investors and partners meet businesses that are prepared, documented and ready to talk.",
        cta: { label: "Get in touch", href: "/contact" },
    },
];

export interface Chapter {
    tagline: string;                       // short promise, shown in brand colour
    why: string;                           // why this solution exists
    how: string;                           // what it does
    outcome: string;                       // the result, in a few words
    benefits: Record<AudienceId, string>;  // how it helps each kind of person
}

// Keys match the category ids in "@/data/nav/solutions".
export const CHAPTERS: Record<string, Chapter> = {
    software: {
        tagline: "Run your business with clarity.",
        why:
            "A business cannot grow what it cannot see. Most small businesses run on memory, paper and instinct, so stock goes missing, money leaks and nobody can say what is really working. Software is where everything else begins: clear, current records.",
        how:
            "Inventory, cashflow, sales, customer and team tools in one place, built for the way African businesses actually operate, including offline. Alongside them: being found on Google, advertising, analytics and automation.",
        outcome: "Clear records you can trust.",
        benefits: {
            owners: "See your stock, cash, sales and team in one place, and decide with facts instead of guesses.",
            partners: "Something real to sell. You earn a share of each eligible Access Key sale and help businesses get set up.",
            newcomers: "Start with good habits from day one: record every sale and expense before the business gets complicated.",
            enthusiasts: "See how a well-run business is organised, and learn what the numbers behind it look like.",
            investors: "Reliable records make a business easier to understand and evaluate.",
        },
    },
    knowledge: {
        tagline: "Learn from people who have done it.",
        why:
            "Good business knowledge is hard to find and rarely written for African conditions. Too many owners learn through expensive mistakes that someone else has already survived.",
        how:
            "Interviews with entrepreneurs, masterclasses, training, workshops, guides and case studies. Practical, honest and drawn from real businesses.",
        outcome: "Better decisions, earlier.",
        benefits: {
            owners: "Practical lessons on marketing, sales, finance and operations from people who have run real businesses.",
            partners: "Sharper answers when the businesses you serve ask for advice, and better ways to explain what Plurse does.",
            newcomers: "A clear starting point: how businesses begin, the mistakes to avoid and the decisions that matter most.",
            enthusiasts: "Open stories and lessons for anyone curious about how businesses are built. No business required.",
            investors: "Insight into how founders think, and how the businesses in the community are learning and growing.",
        },
    },
    development: {
        tagline: "Grow with a plan.",
        why:
            "Many businesses stay the same size for years. Not for lack of effort, but because nobody helped them plan the next step or look at the business from the outside.",
        how:
            "Strategy and planning, advisory, marketing and brand positioning, customer acquisition, sales growth, operational improvement and support for expansion.",
        outcome: "A clear next step.",
        benefits: {
            owners: "Hands-on support to plan, position and grow, from marketing to expansion.",
            partners: "A deeper service to offer the businesses you bring to Plurse, beyond the software.",
            newcomers: "Help turning an idea into a plan: who your customers are, how to reach them and what to do first.",
            enthusiasts: "See how growth strategies are built through the case studies and conversations around them.",
            investors: "Businesses with a clear plan and a record of acting on it are easier to evaluate.",
        },
    },
    assessment: {
        tagline: "Know exactly where you stand.",
        why:
            "You cannot improve, or convince anyone of, what you have never measured. Few businesses get an honest, structured look at their health, their team or their readiness for investment.",
        how:
            "Business health and performance assessments, founder and team assessment, evaluation, pitch preparation and help with financial documentation and reporting.",
        outcome: "An honest picture, in writing.",
        benefits: {
            owners: "An honest picture of your business and your team: what to fix first and how ready you are for the next stage.",
            partners: "A way to help the businesses you serve measure their progress, and show it.",
            newcomers: "Test your idea and your readiness before you put in money and time.",
            enthusiasts: "Understand what separates a healthy business from one that is struggling.",
            investors: "A consistent, documented way to understand a business and its leadership. Assessment never guarantees an introduction or funding.",
        },
    },
    network: {
        tagline: "Grow with the right people.",
        why:
            "Businesses grow through who they know: customers, suppliers, partners and mentors. Most small businesses have no access to those networks, or do not know where to start.",
        how:
            "Channel partners and redistributors, business partners, mentors, industry experts, collaborations, an entrepreneur community, events, and customer and supplier connections.",
        outcome: "Doors that were closed, opened.",
        benefits: {
            owners: "Find customers, suppliers, mentors and partners, and learn from other owners facing the same problems.",
            partners: "Grow your own network and your reach, and meet businesses that need what you offer.",
            newcomers: "Find mentors and a community that makes the first steps less lonely.",
            enthusiasts: "Join the conversation: events, discussions and a community of people who care about business.",
            investors: "Meet founders and businesses through a community, not a cold email.",
        },
    },
    capital: {
        tagline: "When you are ready, open the door.",
        why:
            "Growth often needs money, and capital is hard for small African businesses to reach. Investors face the opposite problem: finding businesses they can trust and understand.",
        how:
            "Investor connections, angel investors, venture capital, debt financing, grants and funding opportunities, and investment opportunities, for businesses that are ready.",
        outcome: "A path to funding. Never a promise of it.",
        benefits: {
            owners: "A path to funders when your records, your numbers and your story are ready. Funding is never guaranteed.",
            partners: "A way to help the businesses you serve move toward capital.",
            newcomers: "A long-term goal to build toward, and a clear idea of what funders look for from day one.",
            enthusiasts: "Learn how funding works and what investors really look for.",
            investors: "Meet prepared businesses with documented performance, and make your own decisions.",
        },
    },
};

// The three gaps the six solutions close.
export const THEMES = [
    { title: "Visibility", body: "Know what is really happening in your business.", categories: ["software"] },
    { title: "Knowledge", body: "Learn what to do about it, and show how far you have come.", categories: ["knowledge", "development", "assessment"] },
    { title: "Access", body: "Reach the people and the capital that help you grow.", categories: ["network", "capital"] },
];