"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { tryCatch } from "@/hooks/try-catch";
import { toggleLessonProgress } from "../actions";

interface iAppProps {
    lessonId: string;
    courseSlug: string;
    completed: boolean;
}

export function LessonProgressButton({ lessonId, courseSlug, completed }: iAppProps) {
    const [pending, startTransition] = useTransition();
    const router = useRouter();

    function onClick() {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(
                toggleLessonProgress(lessonId, courseSlug, !completed)
            );

            if (error) {
                toast.error("Error al actualizar el progreso.");
                return;
            }

            if (result.status === "success") {
                toast.success(result.message);
                router.refresh();
            } else {
                toast.error(result.message);
            }
        });
    }

    return (
        <Button
            variant={completed ? "secondary" : "default"}
            onClick={onClick}
            disabled={pending}
        >
            {pending ? (
                <Loader2 className="size-4 animate-spin" />
            ) : completed ? (
                <CheckCircle2 className="size-4" />
            ) : (
                <Circle className="size-4" />
            )}
            {completed ? "Completada" : "Marcar como completada"}
        </Button>
    );
}
