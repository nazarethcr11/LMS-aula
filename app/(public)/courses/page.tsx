import Link from "next/link";
import { getAllCourses } from "@/app/data/course/get-all-courses";
import { EmptyState } from "@/components/general/empty-state";
import { categoryLabel, plural } from "@/lib/labels";
import { cn } from "@/lib/utils";
import { PublicCourseCard } from "../_components/course-card";

type SearchParams = Promise<{ q?: string | string[]; category?: string | string[] }>;

const first = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function catalogHref(category: string, query: string) {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category) params.set("category", category);
    return params.size > 0 ? `/courses?${params}` : "/courses";
}

export default async function PublicCoursesPage({ searchParams }: { searchParams: SearchParams }) {
    const params = await searchParams;
    const query = first(params.q);
    const category = first(params.category);
    const courses = await getAllCourses();

    const categories = [...new Set(courses.map((course) => course.category))].sort();
    const needle = normalize(query);
    const results = courses.filter(
        (course) =>
            (!category || course.category === category) &&
            normalize(`${course.title} ${course.smallDescription} ${categoryLabel(course.category)}`).includes(needle)
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    {query ? `Resultados para “${query}”` : "Explorar cursos"}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">{plural(results.length, "curso", "cursos")}</p>
            </div>

            <nav aria-label="Temas" className="no-scrollbar -mx-4 overflow-x-auto px-4 pb-1">
                <ul className="flex gap-2">
                    {["", ...categories].map((item) => {
                        const active = item === category;
                        return (
                            <li key={item || "all"}>
                                <Link
                                    href={catalogHref(item, query)}
                                    aria-current={active ? "true" : undefined}
                                    className={cn(
                                        "flex h-9 items-center rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors",
                                        active
                                            ? "border-primary bg-primary text-primary-foreground"
                                            : "bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                    )}
                                >
                                    {item ? categoryLabel(item) : "Todos"}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {results.length > 0 ? (
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
                    {results.map((course, index) => (
                        <li key={course.id}>
                            <PublicCourseCard data={course} eager={index < 3} />
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState
                    title="No encontramos cursos"
                    description="Prueba con otra palabra o elige otro tema."
                    buttonText="Ver todos los cursos"
                    href="/courses"
                />
            )}
        </div>
    );
}
