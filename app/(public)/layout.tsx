import { ReactNode } from "react";
import { cookies } from "next/headers";
import { getSessionUser } from "@/app/data/user/get-session-user";
import { SidebarProvider } from "@/components/ui/sidebar";
import { brand } from "@/lib/brand";
import { MobileNav } from "./_components/mobile-nav";
import { PublicHeader } from "./_components/public-header";
import { PublicSidebar } from "./_components/public-sidebar";

export default async function LayoutPublic({ children }: { children: ReactNode }) {
    const [user, cookieStore] = await Promise.all([getSessionUser(), cookies()]);
    const sidebarOpen = cookieStore.get("sidebar_state")?.value !== "false";

    return (
        <SidebarProvider defaultOpen={sidebarOpen}>
            <PublicSidebar role={user?.role} />
            <div className="flex min-w-0 flex-1 flex-col">
                <PublicHeader
                    user={user && { name: user.name, email: user.email, image: user.image, role: user.role }}
                />
                <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-6">{children}</main>
                <footer className="px-4 py-6 text-center text-xs text-muted-foreground md:px-6">
                    © {new Date().getFullYear()} {brand.name}
                </footer>
                <MobileNav role={user?.role} isGuest={!user} />
            </div>
        </SidebarProvider>
    );
}
