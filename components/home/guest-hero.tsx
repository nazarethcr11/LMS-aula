import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function GuestHero() {
    return (
        <section className="relative isolate overflow-hidden rounded-xl bg-primary px-6 py-10 text-primary-foreground md:px-10 md:py-12">
            <div className="absolute -top-24 -right-16 -z-10 size-72 rounded-full bg-white/10" aria-hidden="true" />
            <div className="absolute right-32 -bottom-28 -z-10 size-56 rounded-full border-28 border-white/10" aria-hidden="true" />
            <h1 className="max-w-lg text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
                Aprende algo nuevo, a tu ritmo
            </h1>
            <p className="mt-3 max-w-lg text-base text-balance text-primary-foreground/90">
                Elige un curso, avanza lección por lección y retoma donde quieras.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
                <Link
                    href="/courses"
                    className={buttonVariants({ size: "lg", className: "bg-white text-[#5a43d3] hover:bg-white/90" })}
                >
                    Explorar cursos
                    <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                    href="/login"
                    className={buttonVariants({ size: "lg", className: "border-white/60 bg-transparent hover:bg-white/10" })}
                >
                    Crear cuenta
                </Link>
            </div>
        </section>
    );
}
