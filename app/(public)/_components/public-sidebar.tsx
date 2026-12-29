"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "@/components/ui/sidebar";
import { BrandLogo } from "@/components/general/brand-logo";
import { getNavItems, isActivePath } from "./nav-items";

const itemClass = "h-10 gap-3 rounded-full px-3 font-medium";

export function PublicSidebar({ role }: { role?: string | null }) {
    const pathname = usePathname();
    const { open, toggleSidebar } = useSidebar();
    const ToggleIcon = open ? PanelLeftClose : PanelLeftOpen;

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader className="h-16 justify-center px-4 group-data-[collapsible=icon]:px-2">
                <Link href="/" className="w-fit rounded-lg">
                    <BrandLogo />
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup className="px-3 pt-4 group-data-[collapsible=icon]:px-2">
                    <nav aria-label="Principal">
                        <SidebarMenu className="gap-1.5">
                            {getNavItems(role).map((item) => {
                                const active = isActivePath(pathname, item.href);
                                return (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton
                                            isActive={active}
                                            tooltip={item.title}
                                            className={itemClass}
                                            render={
                                                <Link href={item.href} aria-current={active ? "page" : undefined}>
                                                    <item.icon aria-hidden="true" />
                                                    <span>{item.title}</span>
                                                </Link>
                                            }
                                        />
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </nav>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="px-3 pb-4 group-data-[collapsible=icon]:px-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            onClick={toggleSidebar}
                            tooltip="Expandir menú"
                            className={itemClass}
                        >
                            <ToggleIcon aria-hidden="true" />
                            <span>{open ? "Contraer menú" : "Expandir menú"}</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
