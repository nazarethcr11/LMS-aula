import { z } from "zod";

export const courseLevel = [
  "Beginner",
  "Intermediate",
  "Advanced",
] as const;

export const courseStatus = [
  "Draft",
  "Published",
  "Archived",
] as const;

export const courseCategory = [
  "Programming",
  "Design",
  "Engineering",
] as const;

export const courseSchema = z.object({
  title: z
    .string()
    .min(3, { message: "El título debe tener al menos 3 caracteres" })
    .max(100, { message: "El título no puede tener más de 100 caracteres" }),

  description: z
    .string()
    .min(3, { message: "La descripción debe tener al menos 3 caracteres" }),

  fileKey: z
    .string()
    .min(1, { message: "El archivo es obligatorio" }),

  previewVideoKey: z
    .string()
    .optional(),

  price: z
    .coerce
    .number()
    .min(1, { message: "El precio debe ser un número positivo" }),

  duration: z
    .coerce
    .number()
    .min(1, { message: "La duración debe ser como mínimo 1 hora" })
    .max(10000, {
      message: "La duración no puede ser mayor a 10000 horas",
    }),

  level: z.enum(courseLevel, {
    message: "El nivel del curso es obligatorio",
  }),

  category: z.enum(courseCategory, {
    message: "La categoría del curso es obligatoria",
  }),

  smallDescription: z
    .string()
    .min(3, {
      message: "La descripción corta debe tener al menos 3 caracteres",
    })
    .max(200, {
      message: "La descripción corta no puede tener más de 200 caracteres",
    }),

  slug: z
    .string()
    .min(3, { message: "El slug debe tener al menos 3 caracteres" }),

  status: z.enum(courseStatus, {
    message: "El estado del curso es obligatorio",
  }),
});

export const chapterSchema = z.object({
  name: z
    .string()
    .min(3, { message: "El título debe tener al menos 3 caracteres" }),
  courseId: z
    .string().uuid({ message: "El ID del curso es inválido" }),
});

export const lessonSchema = z.object({
  name: z
    .string()
    .min(3, { message: "El título debe tener al menos 3 caracteres" }),
  chapterId: z
    .string().uuid({ message: "El ID del capítulo es inválido" }),
  courseId: z
    .string().uuid({ message: "El ID del curso es inválido" }),
  description: z
    .string()
    .min(3, { message: "La descripción debe tener al menos 3 caracteres" })
    .optional(),
  thumbnailKey: z
    .string()
    .optional(),
  videoKey: z
    .string()
    .optional(),
  resources: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string().min(1, { message: "El nombre del recurso es obligatorio" }),
        fileKey: z.string().min(1, { message: "El archivo es obligatorio" }),
      })
    )
    .optional(),
});



export type CourseFormInput = z.input<typeof courseSchema>;
export type CourseSchemaType = z.output<typeof courseSchema>;

export type ChapterFormInput = z.input<typeof chapterSchema>;
export type ChapterSchemaType = z.output<typeof chapterSchema>;

export type LessonFormInput = z.input<typeof lessonSchema>;
export type LessonSchemaType = z.output<typeof lessonSchema>;