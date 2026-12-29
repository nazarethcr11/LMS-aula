import { EmptyState } from "@/components/general/empty-state";

export default function CourseNotFound() {
    return (
        <EmptyState
            title="Este curso no está disponible"
            description="Puede que el enlace sea incorrecto o que el curso ya no esté publicado."
            buttonText="Ver todos los cursos"
            href="/courses"
        />
    );
}
