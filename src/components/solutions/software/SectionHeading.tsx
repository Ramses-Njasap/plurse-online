// src/components/solution-pages/SectionHeading.tsx
// Eyebrow + two-tone heading (+ optional description). Used by every section.

interface Props {
    eyebrow: string;
    title: string;
    accent?: string;
    description?: string;
    /** left: stacked, left-aligned. center: centred. split: heading left, description right. */
    align?: "left" | "center" | "split";
    size?: "lg" | "md";
}

export default function SectionHeading({ eyebrow, title, accent, description, align = "left", size = "lg" }: Props) {
    const centered = align === "center";

    const heading = (
        <>
            <p
                className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4"
                style={{ color: "var(--brand)" }}
            >
                {eyebrow}
            </p>
            <h2
                className={`font-bold tracking-[-0.03em] leading-[1.12] ${size === "lg" ? "text-[2rem] sm:text-[2.5rem]" : "text-[1.75rem] sm:text-[2.25rem]"
                    }`}
                style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", margin: 0 }}
            >
                {title}
                {accent && (
                    <>
                        <br className="hidden sm:block" />
                        <span style={{ color: "var(--brand)" }}> {accent}</span>
                    </>
                )}
            </h2>
        </>
    );

    if (align === "split") {
        return (
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>{heading}</div>
                {description && (
                    <p
                        className="text-[14.5px] leading-[1.7] md:text-right"
                        style={{ color: "var(--text-muted)", maxWidth: "360px", margin: 0, flexShrink: 0 }}
                    >
                        {description}
                    </p>
                )}
            </div>
        );
    }

    return (
        <div className={centered ? "text-center" : ""}>
            {heading}
            {description && (
                <p
                    className={`text-[15.5px] leading-[1.75] mt-5 ${centered ? "mx-auto" : ""}`}
                    style={{ color: "var(--text-muted)", maxWidth: "520px" }}
                >
                    {description}
                </p>
            )}
        </div>
    );
}