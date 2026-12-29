import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="mb-4 flex w-fit items-center gap-2 rounded-sm text-sm font-medium text-muted-foreground hover:text-foreground"
        >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {children}
        </Link>
    );
}
