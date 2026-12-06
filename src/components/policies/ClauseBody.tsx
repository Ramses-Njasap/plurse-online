// src/components/policies/ClauseBody.tsx
// Renders the blocks inside one clause: paragraphs, lists and tables.

import type { Block } from "@/data/policies/types";
import Rich from "./Rich";

export default function ClauseBody({ blocks }: { blocks: Block[] }) {
    return (
        <div className="flex flex-col gap-4">
            {blocks.map((b, i) => {
                if (b.type === "p") {
                    return (
                        <p key={i} className="text-[15px] leading-[1.85]" style={{ color: "var(--text-muted)" }}>
                            <Rich text={b.text} />
                        </p>
                    );
                }

                if (b.type === "list") {
                    return (
                        <ul key={i} className="flex flex-col gap-2.5 list-none p-0 m-0">
                            {b.items.map(item => (
                                <li key={item} className="flex gap-3 text-[15px] leading-[1.75]" style={{ color: "var(--text-muted)" }}>
                                    <span
                                        aria-hidden
                                        className="block shrink-0 rounded-full mt-[11px]"
                                        style={{ width: "5px", height: "5px", background: "var(--brand)" }}
                                    />
                                    <span><Rich text={item} /></span>
                                </li>
                            ))}
                        </ul>
                    );
                }

                return (
                    <div
                        key={i}
                        className="overflow-x-auto rounded-xl"
                        style={{ border: "1px solid var(--border)" }}
                    >
                        <table className="w-full text-left text-[13.5px]" style={{ borderCollapse: "collapse" }}>
                            <thead>
                                <tr style={{ background: "var(--surface-muted)" }}>
                                    {b.head.map(h => (
                                        <th
                                            key={h}
                                            className="px-4 py-3 font-semibold whitespace-nowrap"
                                            style={{ color: "var(--foreground)", borderBottom: "1px solid var(--border)" }}
                                        >
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {b.rows.map((row, r) => (
                                    <tr key={r}>
                                        {row.map((cell, k) => (
                                            <td
                                                key={k}
                                                className="px-4 py-3"
                                                style={{
                                                    color: "var(--text-muted)",
                                                    borderBottom: r < b.rows.length - 1 ? "1px solid var(--border)" : "none",
                                                }}
                                            >
                                                <Rich text={cell} />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );
            })}
        </div>
    );
}