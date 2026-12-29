"use client";

import Form from "next/form";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function SearchForm({ className }: { className?: string }) {
    const query = useSearchParams().get("q") ?? "";

    return (
        <Form action="/courses" role="search" className={className}>
            <div className="relative">
                <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                />
                <Input
                    key={query}
                    type="search"
                    name="q"
                    defaultValue={query}
                    placeholder="Buscar un curso"
                    aria-label="Buscar un curso"
                    className="rounded-full border-transparent bg-muted pl-10"
                />
            </div>
        </Form>
    );
}
