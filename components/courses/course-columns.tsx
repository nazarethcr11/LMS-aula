"use client";

import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

interface CourseColumnsProps {
    media: ReactNode;
    about: ReactNode;
    lessons: ReactNode;
    lessonsLabel: string;
}

const tabs = ["lessons", "about"] as const;

/** Dos columnas en escritorio; en móvil, el temario y la descripción pasan a pestañas. */
export function CourseColumns({ media, about, lessons, lessonsLabel }: CourseColumnsProps) {
    const [tab, setTab] = useState<(typeof tabs)[number]>("lessons");

    return (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr]">
            <div className="min-w-0 lg:col-start-1">{media}</div>

            <div className="grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1 lg:hidden">
                {tabs.map((item) => (
                    <button
                        key={item}
                        type="button"
                        aria-pressed={tab === item}
                        onClick={() => setTab(item)}
                        className={cn(
                            "h-10 rounded-lg text-sm font-semibold outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                            tab === item ? "bg-primary text-primary-foreground" : "text-secondary-foreground"
                        )}
                    >
                        {item === "lessons" ? lessonsLabel : "Descripción"}
                    </button>
                ))}
            </div>

            <section className={cn("min-w-0 lg:col-start-1 lg:row-start-2", tab !== "about" && "max-lg:hidden")}>
                {about}
            </section>
            <aside
                className={cn(
                    "min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1",
                    tab !== "lessons" && "max-lg:hidden"
                )}
            >
                {lessons}
            </aside>
        </div>
    );
}
