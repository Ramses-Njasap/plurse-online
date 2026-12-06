// src/data/policies/helpers.ts
// Tiny builders so the policy files stay readable.

import type { Block, Clause } from "./types";

export const p = (text: string): Block => ({ type: "p", text });
export const ul = (...items: string[]): Block => ({ type: "list", items });
export const table = (head: string[], rows: string[][]): Block => ({ type: "table", head, rows });

/** clause("Title", "one paragraph") or clause("Title", [p(..), ul(..)], "internal draft note") */
export const clause = (title: string, body: string | Block[], draftNote?: string): Clause => ({
    title,
    blocks: typeof body === "string" ? [p(body)] : body,
    draftNote,
});