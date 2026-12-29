import { BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "../ui/button";

interface iAppProps {
    title: string;
    description: string;
    buttonText: string;
    href: string;
}

export function EmptyState({ title, description, buttonText, href }: iAppProps) {
    return (
        <div className="flex flex-col flex-1 h-full items-center justify-center rounded-xl border border-dashed bg-card p-8 text-center animate-in fade-in-50">
            <div className="flex size-20 items-center justify-center rounded-full bg-secondary text-secondary-foreground mb-4">
                <BookOpen className="size-9" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-sm text-muted-foreground">
                {description}
            </p>
            <Link href={href} className={buttonVariants({ className: "mt-6" })}>
                {buttonText}
                <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
        </div>
    );
}