import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup
} from "@/components/ui/dropdown-menu"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

import { ChevronDown, LogOut, BookOpen, GraduationCap, Home, LayoutDashboard } from "lucide-react"
import Link from "next/link";
import { useSignOut } from "@/hooks/use-singout";

interface iAppProps {
    name: string;
    email: string;
    imageUrl?: string | null;
    role?: string | null;
}

export function UserDropdown({name, email, imageUrl, role}: iAppProps) {
    const signOut = useSignOut();

return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
            <Button variant="ghost" className="h-auto gap-2 p-1 pr-2.5">
            <Avatar>
                {imageUrl && <AvatarImage src={imageUrl} alt="" />}
                <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <span className="hidden max-w-32 truncate sm:block">{name}</span>
            <span className="sr-only">Abrir menú de cuenta</span>
            <ChevronDown size={16} strokeWidth={2} className="opacity-60" aria-hidden="true" />
            </Button>
        }
        />
      <DropdownMenuContent align="end" className="max-w-64">
        <DropdownMenuGroup>
            <DropdownMenuLabel className="flex flex-col min-w-0">
            <span className="font-medium text-foreground text-sm truncate">{name}</span>
            <span className="text-xs font-normal text-muted-foreground truncate">{email}</span>
            </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
            <DropdownMenuItem
            render={
                <Link href="/">
                <Home size={16} strokeWidth={2} className="opacity-60" aria-hidden="true" />
                <span>Inicio</span>
                </Link>
            }
            />
            <DropdownMenuItem
            render={
                <Link href="/courses">
                <BookOpen size={16} strokeWidth={2} className="opacity-60" aria-hidden="true" />
                <span>Cursos</span>
                </Link>
            }
            />
            {role !== "admin" && (
                <DropdownMenuItem
                render={
                    <Link href="/mis-cursos">
                    <GraduationCap size={16} strokeWidth={2} className="opacity-60" aria-hidden="true" />
                    <span>Mis cursos</span>
                    </Link>
                }
                />
            )}
            {role === "admin" && (
                <DropdownMenuItem
                render={
                    <Link href="/admin">
                    <LayoutDashboard size={16} strokeWidth={2} className="opacity-60" aria-hidden="true" />
                    <span>Administrar</span>
                    </Link>
                }
                />
            )}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signOut}>
            <LogOut size={16} strokeWidth={2} className="opacity-60" aria-hidden="true" />
            <span>Cerrar sesión</span>
        </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
  );
} 