// src/data/policies/types.ts

export type Block =
    | { type: "p"; text: string }
    | { type: "list"; items: string[] }
    | { type: "table"; head: string[]; rows: string[][] };

export interface Clause {
    title: string;
    blocks: Block[];
    /** Internal note. Shown only while LEGAL_STATUS is "draft"; never shown once published. */
    draftNote?: string;
}

export type PolicyGroupId = "everyone" | "software" | "partners" | "future";

export interface PolicyGroup {
    id: PolicyGroupId;
    title: string;
    description: string;
}

export interface Policy {
    slug: string;                 // URL: /policies/<slug>
    title: string;
    summary: string;              // one or two sentences, shown on the hub
    audience: string;             // small tag, e.g. "Everyone", "Channel Partners"
    group: PolicyGroupId;
    status: "active" | "future";  // "future" = not in force until the service launches
    futureNote?: string;          // completes: "This policy takes effect only when ..."
    intro?: string;
    clauses: Clause[];
    related: string[];            // slugs
    draftNote?: string;           // page-level internal note
}