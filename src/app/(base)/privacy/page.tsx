// src/app/(base)/privacy/page.tsx
// Old /privacy link now points to the new policy page.
import { permanentRedirect } from "next/navigation";

export default function Page() {
    permanentRedirect("/policies/privacy");
}