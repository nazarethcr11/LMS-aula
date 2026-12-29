import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { deleteLesson } from "../action";
import { tryCatch } from "@/hooks/try-catch";
import { toast } from "sonner";

export function DeleteLesson({chapterId, courseId, lessonId}: {chapterId: string; courseId: string; lessonId: string}) {
    const [open, setOpen] = useState(false);
    const [pending, startTransition] = useTransition();

    async function onSubmit() {
        startTransition(async()=>{
            const {data:result, error} = await tryCatch(deleteLesson({
                chapterId,courseId,lessonId
            })
            );
            if (error){
                toast.error("An unexpected error occurred while deleting the lesson");
                return;
            }

            if (result.status === "success") {
                toast.success(result.message);
                setOpen(false);
            }else if (result.status === "error") {
                toast.error(result.message);
            }
        })
    }

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger render={
                <Button variant="ghost" size="icon">
                    <Trash2 className="size-4" />
                </Button>
            }>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Estas seguro de que quieres eliminar esta lección?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Esta acción no se puede deshacer.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <Button type="submit" onClick={onSubmit} disabled={pending}>
                        {pending?"Eliminando...":"Eliminar"}
                    </Button>
                </AlertDialogFooter> 
            </AlertDialogContent>

        </AlertDialog>
    )
}