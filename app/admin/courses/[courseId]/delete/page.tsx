"use client";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { tryCatch } from "@/hooks/try-catch";
import Link from "next/link";
import { useTransition } from "react";
import { toast } from "sonner";
import { deleteCourse } from "./action";
import { useParams, useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";

export default function DeleteCoursePage() {

    const [pending, startTransition] = useTransition();
    const {courseId}=useParams<{courseId: string}>();
    const router = useRouter();

    function onSubmit() {
        startTransition(async () => {
          const {data:result, error}=await tryCatch(
            deleteCourse(courseId)
          )
    
          if (error) {
            toast.error("Error al eliminar el curso.");
            return;
          }
          if (result.status === "success") {
            toast.success(result.message);
            router.push("/admin/courses");
          } else if (result.status === "error") {
            toast.error(result.message);
          }
        });
    }
    return (
        <div className="max-x-xl mx-auto w-full">
            <Card className="mt-30">
                <CardHeader>
                    <CardTitle>Eliminar curso</CardTitle>
                    <CardDescription>
                        ¿Estás seguro de que quieres eliminar este curso?
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-end gap-4">
                    <Link href="/admin/courses" className={buttonVariants({ variant: "outline" })}>
                    Cancelar
                    </Link>
                    <Button variant="destructive" onClick={onSubmit} disabled={pending}>
                        {pending ? (
                            <>
                            <Loader2 className="size-4 animate-spin" />
                            Eliminando...
                            </>
                        ):(
                            <>
                            <Trash2 className="size-4" />
                            Eliminar
                            </>
                        )}
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
