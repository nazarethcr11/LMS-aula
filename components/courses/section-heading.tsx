import Link from "next/link";

interface SectionHeadingProps {
    title: string;
    href?: string;
    linkText?: string;
}

export function SectionHeading({ title, href, linkText = "Ver todos" }: SectionHeadingProps) {
    return (
        <div className="mb-3 flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold tracking-tight">{title}</h2>
            {href && (
                <Link
                    href={href}
                    className="rounded-sm text-sm font-medium text-secondary-foreground underline-offset-4 hover:underline"
                >
                    {linkText}
                </Link>
            )}
        </div>
    );
}
