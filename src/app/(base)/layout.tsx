import Navbar from "@/components/Navbar";
import GridBackground from "@/components/Background";
import { ToastProvider } from "@/components/ui";
import { Analytics } from "@vercel/analytics/next";
import { whichUser } from "@/app/utils/auth";
import { CurrentUserProvider } from "@/context/CurrentUserContext";

export default async function MarketingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const currentUser = await whichUser.info;

    return (
        <ToastProvider>
            <CurrentUserProvider currentUser={currentUser ?? null}>
                <div className="min-h-full flex flex-col bg-[#FAFAF9]">
                    <GridBackground />
                    <Navbar />

                    <main className="relative z-10 flex-1 pt-[68px]">
                        {children}
                        <Analytics />
                    </main>
                </div>
            </CurrentUserProvider>
        </ToastProvider>
    );
}