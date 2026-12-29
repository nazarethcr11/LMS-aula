import { redirect } from "next/navigation";
import { getIndividualCourse } from "@/app/data/course/get-course";
import { getEnrollmentStatus } from "@/app/data/user/get-enrollment";
import { requiredUser } from "@/app/data/user/require-user";
import { CheckoutView } from "@/components/checkout/checkout-view";

type Params = Promise<{ slug: string }>;

export default async function CheckoutPage({ params }: { params: Params }) {
    const { slug } = await params;
    await requiredUser();
    const course = await getIndividualCourse(slug);

    // Solo se paga una inscripción pendiente: si ya está activa o aún no existe, vuelve al curso.
    if ((await getEnrollmentStatus(course.id)) !== "Pending") {
        redirect(`/courses/${slug}`);
    }

    return <CheckoutView course={{ ...course, slug }} />;
}
