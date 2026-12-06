// src/components/policies/DraftBanner.tsx
// Honest status banners. Both disappear when the policy is published and in force.

import { LEGAL_STATUS } from "@/data/policies/config";

const box = {
    background: "rgba(245,158,11,0.08)",
    border: "1px solid rgba(245,158,11,0.3)",
    color: "var(--foreground)",
} as const;

const Icon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0 mt-0.5">
        <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
        <path d="M12 9v4M12 17h.01" />
    </svg>
);

export default function DraftBanner({ futureNote }: { futureNote?: string }) {
    const draft = LEGAL_STATUS === "draft";
    if (!draft && !futureNote) return null;

    return (
        <div className="flex flex-col gap-3">
            {draft && (
                <div className="flex gap-3 rounded-xl px-4 py-3.5" style={box} role="note">
                    <Icon />
                    <p className="text-[13.5px] leading-[1.65]">
                        <strong>Working draft.</strong> These policies have not yet been reviewed by a lawyer and are
                        not in force. Highlighted fields are still to be completed.
                    </p>
                </div>
            )}
            {futureNote && (
                <div className="flex gap-3 rounded-xl px-4 py-3.5" style={box} role="note">
                    <Icon />
                    <p className="text-[13.5px] leading-[1.65]">
                        <strong>Not yet in force.</strong> This policy takes effect only when {futureNote.charAt(0).toLowerCase() + futureNote.slice(1)}.
                    </p>
                </div>
            )}
        </div>
    );
}