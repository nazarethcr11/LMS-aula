"use client";

import { AdminGetLessonType } from "@/app/data/admin/admin-get-lesson";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import { lessonSchema, LessonSchemaType } from "@/lib/zodSchemas";
import { ArrowLeft, Loader2, PlusIcon } from "lucide-react";
import Link from "next/link";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RichTextEditor } from "@/components/rich-text-editor/editor";
import { Uploader } from "@/components/file-uploader/uploader";
import { LessonResourceField } from "@/components/file-uploader/lesson-resource-field";
import { useTransition } from "react";
import { tryCatch } from "@/hooks/try-catch";
import { updateLesson } from "../action";
import { toast } from "sonner";

interface iAppProps {
    data: AdminGetLessonType;
    chapterId: string;
    courseId: string;
}


export function LessonForm({ data, chapterId, courseId }: iAppProps) {
    const [pending, startTransition] = useTransition();
    
    const form = useForm<LessonSchemaType>({
        resolver: zodResolver(lessonSchema),
        defaultValues: {
          name: data.title,
          chapterId: chapterId,
          courseId: courseId,
          description: data.description?? undefined,
          videoKey: data.videoKey?? undefined,
          thumbnailKey: data.thumbnailKey?? undefined,
          resources: data.resources,
        },
      });

      const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "resources",
      });

      function onSubmit(values: LessonSchemaType) {
          startTransition(async () => {
            const {data:result, error}=await tryCatch(
              updateLesson(values, data.id)
            )
      
            if (error) {
              toast.error("Error al actualizar la lección.");
              return;
            }
            if (result.status === "success") {
              toast.success(result.message);
            } else if (result.status === "error") {
              toast.error(result.message);
            }
          });
        }
    
    return (
        <div>
            <Link className={buttonVariants({ variant: "outline", className: "mb-6" })} href={`/admin/courses/${courseId}/edit`}>
             <ArrowLeft />
             <span>Regresar</span>
            </Link>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Configuración de la lección
                    </CardTitle>
                    <CardDescription>
                        Configura el video, descripción y materiales de la lección.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form
                        className="space-y-6"
                        onSubmit={form.handleSubmit(onSubmit)}
                    >
                        <Controller
                        name="name"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>
                                Título de la lección
                            </FieldLabel>

                            <Input
                                {...field}
                                id={field.name}
                                placeholder="Título de la lección"
                                aria-invalid={fieldState.invalid}
                            />

                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                            </Field>
                        )}
                        />

                        <Controller
                        name="description"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>
                                Descripción de la lección
                            </FieldLabel>

                            <RichTextEditor field={field} />

                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                            </Field>
                        )}
                        />

                        <Controller
                        name="thumbnailKey"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>
                                Imagen de la lección
                            </FieldLabel>

                            <Uploader onChange={field.onChange} value={field.value} fileTypeAccepted="image" />

                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                            </Field>
                        )}
                        />

                        <Controller
                        name="videoKey"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor={field.name}>
                                Video de la lección
                            </FieldLabel>

                            <Uploader onChange={field.onChange} value={field.value} fileTypeAccepted="video" />

                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                            </Field>
                        )}
                        />

                        <div className="space-y-3">
                            <FieldLabel>Materiales extra</FieldLabel>

                            {fields.map((field, index) => (
                                <Controller
                                key={field.id}
                                name={`resources.${index}`}
                                control={form.control}
                                render={({ field: { value, onChange } }) => (
                                    <LessonResourceField
                                        name={value?.name ?? ""}
                                        fileKey={value?.fileKey ?? ""}
                                        onNameChange={(name) => onChange({ ...value, name })}
                                        onFileChange={(fileKey) => onChange({ ...value, fileKey })}
                                        onRemove={() => remove(index)}
                                    />
                                )}
                                />
                            ))}

                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => append({ name: "", fileKey: "" })}
                            >
                                <PlusIcon className="size-4" />
                                Agregar material
                            </Button>
                        </div>

                        <Button type="submit" disabled={pending}>

                            {pending ? (
                                <>
                                    Actualizando... <Loader2 className="ml-2" />
                                </>
                            ) : (
                                <>
                                    Guardar Lección <PlusIcon className="ml-2" size={16} />
                                </>
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}