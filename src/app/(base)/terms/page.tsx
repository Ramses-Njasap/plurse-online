// src/app/(base)/terms/page.tsx
// Old /terms link now points to the new policy page.
import { permanentRedirect } from "next/navigation";

export default function Page() {
    permanentRedirect("/policies/terms-of-use");
}