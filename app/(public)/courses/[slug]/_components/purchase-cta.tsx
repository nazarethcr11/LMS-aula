"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Play, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { tryCatch } from "@/hooks/try-catch";
import { enrollInCourse } from "../actions";

interface PurchaseCtaProps {
    courseId: string;
    slug: string;
    isEnrolled: boolean;
    continueHref: string | null;
}

export function PurchaseCta({ courseId, slug, isEnrolled, continueHref }: PurchaseCtaProps) {
    const [pending, startTransition] = useTransition();
    const router = useRouter();

    if (isEnrolled) {
        return continueHref ? (
            <Link href={continueHref} className={buttonVariants({ className: "w-full", size: "lg" })}>
                <Play className="size-4 fill-current" aria-hidden="true" />
                Continuar curso
            </Link>
        ) : (
            <Button className="w-full" size="lg" disabled>
                Lecciones en camino
            </Button>
        );
    }

    function onClick() {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(enrollInCourse(courseId));

            if (error) {
                toast.error("Error al iniciar la inscripción.");
                return;
            }

            // Sin sesión, la acción redirige a /login y no devuelve resultado.
            if (!result) return;

            if (result.status === "success") {
                router.push(`/courses/${slug}/checkout`);
            } else {
                toast.error(result.message);
            }
        });
    }

    return (
        <Button className="w-full" size="lg" onClick={onClick} disabled={pending}>
            {pending ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
                <ShoppingCart className="size-4" aria-hidden="true" />
            )}
            {pending ? "Procesando..." : "Comprar curso"}
        </Button>
    );
}
