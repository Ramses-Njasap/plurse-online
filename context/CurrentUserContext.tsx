
"use client";

import { createContext, useContext } from "react";
import type { UserSessionPayload } from "@/app/utils/auth";

export type CurrentUser = UserSessionPayload | null;

const CurrentUserContext = createContext<CurrentUser>(null);

export function CurrentUserProvider({
    currentUser,
    children,
}: {
    currentUser: CurrentUser;
    children: React.ReactNode;
}) {
    return (
        <CurrentUserContext.Provider value={currentUser}>
            {children}
        </CurrentUserContext.Provider>
    );
}

export function useCurrentUser(): CurrentUser {
    return useContext(CurrentUserContext);
}
