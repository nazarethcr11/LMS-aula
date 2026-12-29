"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/general/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/themeToggle";
import { SearchForm } from "./search-form";
import { UserDropdown } from "./user-dropdown";

interface PublicHeaderProps {
    user: { name: string; email: string; image?: string | null; role?: string | null } | null;
}

export function PublicHeader({ user }: PublicHeaderProps) {
    const pathname = usePathname();
    const showMobileSearch = pathname === "/" || pathname === "/courses";

    return (
        <header className="sticky top-0 z-30 border-b bg-card">
            <div className="flex h-16 items-center gap-3 px-4 md:px-6">
                <Link href="/" className="rounded-lg md:hidden">
                    <BrandLogo />
                </Link>
                <Suspense>
                    <SearchForm className="hidden w-full max-w-sm md:block" />
                </Suspense>
                <div className="ml-auto flex items-center gap-2">
                    <ThemeToggle />
                    {user ? (
                        <UserDropdown
                            name={user.name || user.email.split("@")[0]}
                            email={user.email}
                            imageUrl={user.image}
                            role={user.role}
                        />
                    ) : (
                        <Link href="/login" className={buttonVariants()}>
                            Iniciar sesión
                        </Link>
                    )}
                </div>
            </div>
            {showMobileSearch && (
                <Suspense>
                    <SearchForm className="px-4 pb-3 md:hidden" />
                </Suspense>
            )}
        </header>
    );
}
