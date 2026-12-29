"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { getNavItems, isActivePath } from "./nav-items";

interface MobileNavProps {
    role?: string | null;
    isGuest: boolean;
}

/** Barra inferior. Se oculta dentro de un curso, donde ese espacio es para la acción principal. */
export function MobileNav({ role, isGuest }: MobileNavProps) {
    const pathname = usePathname();
    if (pathname.startsWith("/courses/")) return null;

    const items = [
        ...getNavItems(role),
        ...(isGuest ? [{ title: "Ingresar", href: "/login", icon: LogIn }] : []),
    ];

    return (
        <>
            <div className="h-20 md:hidden" aria-hidden="true" />
            <nav
                aria-label="Principal"
                className="fixed inset-x-0 bottom-0 z-40 border-t bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
            >
                <ul className="mx-auto flex max-w-md">
                    {items.map((item) => {
                        const active = isActivePath(pathname, item.href);
                        return (
                            <li key={item.href} className="flex-1">
                                <Link
                                    href={item.href}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium",
                                        active ? "text-secondary-foreground" : "text-muted-foreground"
                                    )}
                                >
                                    <item.icon className="size-5" aria-hidden="true" />
                                    {item.title}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </>
    );
}
