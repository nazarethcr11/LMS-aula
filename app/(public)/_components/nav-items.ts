import { Compass, GraduationCap, Home, LayoutDashboard, type LucideIcon } from "lucide-react";

interface NavItem {
    title: string;
    href: string;
    icon: LucideIcon;
}

export function getNavItems(role?: string | null): NavItem[] {
    const items: NavItem[] = [
        { title: "Inicio", href: "/", icon: Home },
        { title: "Explorar", href: "/courses", icon: Compass },
        { title: "Mis cursos", href: "/mis-cursos", icon: GraduationCap },
    ];
    if (role === "admin") {
        items.push({ title: "Administrar", href: "/admin", icon: LayoutDashboard });
    }
    return items;
}

export function isActivePath(pathname: string, href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
