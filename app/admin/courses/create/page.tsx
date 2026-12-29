"use client";

import { ArrowLeft, Loader2, PlusIcon, SparkleIcon } from "lucide-react";
import { categoryLabel, labelItems, levelLabel, statusLabel } from "@/lib/labels";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import slugify from "slugify";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import {
    courseCategory,
  CourseFormInput,
  courseLevel,
  courseSchema,
  CourseSchemaType,
  courseStatus,
} from "@/lib/zodSchemas";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RichTextEditor } from "@/components/rich-text-editor/editor";
import { Uploader } from "@/components/file-uploader/uploader";
import { useTransition } from "react";
import { tryCatch } from "@/hooks/try-catch";
import { CreateCourse } from "./action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function CourseCreationPage() {

const [pending, startTransition] = useTransition();
const router = useRouter();

  const form = useForm<CourseFormInput, any, CourseSchemaType>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      title: "",
      description: "",
      fileKey: "",
      previewVideoKey: "",
      price: 0,
      duration: 0,
      level: "Beginner",
      category: "Programming",
      smallDescription: "",
      slug: "",
      status: "Draft",
    },
  });

  function onSubmit(values: CourseSchemaType) {
    startTransition(async () => {
      const {data:result, error}=await tryCatch(
        CreateCourse(values)
      )

      if (error) {
        toast.error("Error al crear el curso.");
        return;
      }
      if (result.status === "success") {
        toast.success(result.message);
        form.reset();
        router.push("/admin/courses");
      } else if (result.status === "error") {
        toast.error(result.message);
      }
    });
  }

  return (
    <>
      <div className="flex items-center gap-4">
        <Link
          href="/admin/courses"
          className={buttonVariants({
            variant: "outline",
            size: "icon",
          })}
        >
          <ArrowLeft className="size-4" />
        </Link>

        <h1 className="text-2xl font-bold">Crear curso</h1>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Información básica</CardTitle>

          <CardDescription>
            Aquí puedes crear un curso y agregarlo a tu lista de cursos.
            Asegúrate de completar toda la información necesaria antes de
            guardar el curso.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            className="space-y-8"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Título
                  </FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    placeholder="Título del curso"
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <div className="flex gap-4 items-end">
                <Controller
                name="slug"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="w-full">
                    <FieldLabel htmlFor={field.name}>
                        Slug
                    </FieldLabel>

                    <Input
                        {...field}
                        id={field.name}
                        placeholder="Slug del curso"
                        aria-invalid={fieldState.invalid}
                    />

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
                />
                <Button type="button" className="w-fit" onClick={()=>{
                    const titleValue = form.getValues("title");
                    const slugValue = slugify(titleValue, { lower: true, strict: true });
                    form.setValue("slug", slugValue, { shouldValidate: true});
                }}>
                    Generar slug <SparkleIcon className="ml-1" size={16} />
                </Button>
            </div>
            <Controller
                name="smallDescription"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="w-full">
                    <FieldLabel htmlFor={field.name}>
                        Descripción corta
                    </FieldLabel>

                    <Textarea
                        {...field}
                        id={field.name}
                        placeholder="Descripción corta del curso"
                        className="min-h-[100px]"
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
                    <Field data-invalid={fieldState.invalid} className="w-full">
                    <FieldLabel htmlFor={field.name}>
                        Descripción
                    </FieldLabel>

                    <RichTextEditor field={field} />

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
            />
            <Controller
                name="fileKey"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="w-full">
                    <FieldLabel htmlFor={field.name}>
                        Imagen de portada 
                    </FieldLabel>

                    <Uploader value={field.value} onChange={field.onChange} fileTypeAccepted="image" />

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
            />
            <Controller
                name="previewVideoKey"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="w-full">
                    <FieldLabel htmlFor={field.name}>
                        Video de vista previa (opcional)
                    </FieldLabel>

                    <Uploader value={field.value} onChange={field.onChange} fileTypeAccepted="video" />

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Controller
                name="category"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="w-full">
                    <FieldLabel htmlFor={field.name}>
                        Categoría
                    </FieldLabel>

                    <Select onValueChange={field.onChange} value={field.value} items={labelItems(courseCategory, categoryLabel)}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Selecciona una categoría" />
                        </SelectTrigger>
                        <SelectContent>
                            {courseCategory.map((category) => (
                                <SelectItem key={category} value={category}>
                                    {categoryLabel(category)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
                />

                <Controller
                name="level"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="w-full">
                    <FieldLabel htmlFor={field.name}>
                        Nivel
                    </FieldLabel>

                    <Select onValueChange={field.onChange} value={field.value} items={labelItems(courseLevel, levelLabel)}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Selecciona un nivel" />
                        </SelectTrigger>
                        <SelectContent>
                            {courseLevel.map((category) => (
                                <SelectItem key={category} value={category}>
                                    {levelLabel(category)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Controller
                name="duration"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="w-full">
                    <FieldLabel htmlFor={field.name}>
                        Duración en horas
                    </FieldLabel>

                    <Input
                        {...field}
                        id={field.name}
                        type="number"
                        placeholder="Duración del curso"
                        value={field.value as number | ""}
                    />

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
            />
            <Controller
                name="price"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="w-full">
                    <FieldLabel htmlFor={field.name}>
                        Precio en USD
                    </FieldLabel>

                    <Input
                        {...field}
                        id={field.name}
                        type="number"
                        placeholder="Precio del curso"
                        value={field.value as number | ""}
                    />

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
            />
            </div>

            <Controller
                name="status"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="w-full">
                    <FieldLabel htmlFor={field.name}>
                        Estado del curso
                    </FieldLabel>

                    <Select onValueChange={field.onChange} value={field.value} items={labelItems(courseStatus, statusLabel)}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Selecciona un estado" />
                        </SelectTrigger>
                        <SelectContent>
                            {courseStatus.map((category) => (
                                <SelectItem key={category} value={category}>
                                    {statusLabel(category)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
                />

            <Button type="submit" disabled={pending} >
              {pending ? 
              <>
                Creando curso...
                <Loader2 className="ml-2 size-4 animate-spin" />
              </> : <>
                Crear curso <PlusIcon className="ml-2" size={16} />
              </>}
            </Button>
          </form>
        </CardContent>
      </Card>
    </>
  );
}