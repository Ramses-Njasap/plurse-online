// src/components/policies/Rich.tsx
// Renders policy text and fills in {{fields}} from config.ts.
// An empty field shows as a highlighted [placeholder]; an email field becomes a mailto link.

import { Fragment } from "react";
import { LEGAL_VALUES, TOKEN_LABELS, type TokenKey } from "@/data/policies/config";

export default function Rich({ text }: { text: string }) {
    const re = /\{\{(\w+)\}\}/g;
    const parts: React.ReactNode[] = [];
    let last = 0;
    let m: RegExpExecArray | null;

    while ((m = re.exec(text)) !== null) {
        if (m.index > last) parts.push(text.slice(last, m.index));

        const key = m[1] as TokenKey;
        const value = LEGAL_VALUES[key];

        if (value) {
            parts.push(
                key.endsWith("Email") ? (
                    <a key={m.index} href={`mailto:${value}`} style={{ color: "var(--brand)" }}>{value}</a>
                ) : (
                    <Fragment key={m.index}>{value}</Fragment>
                )
            );
        } else {
            parts.push(
                <mark
                    key={m.index}
                    style={{
                        background: "rgba(245,158,11,0.18)",
                        color: "var(--foreground)",
                        padding: "0 5px",
                        borderRadius: "4px",
                        fontWeight: 500,
                    }}
                >
                    [{TOKEN_LABELS[key] ?? key}]
                </mark>
            );
        }
        last = m.index + m[0].length;
    }

    if (last < text.length) parts.push(text.slice(last));
    return <>{parts}</>;
}