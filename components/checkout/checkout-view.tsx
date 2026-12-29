import Image from "next/image";
import { BackLink } from "@/components/courses/back-link";
import { SectionHeading } from "@/components/courses/section-heading";
import PayPalCheckout from "@/components/paypal/paypal-checkout";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { categoryLabel, plural } from "@/lib/labels";

interface CheckoutViewProps {
    course: {
        id: string;
        slug: string;
        title: string;
        category: string;
        fileKey: string;
        price: number;
        duration: number;
        chapter: { lessons: unknown[] }[];
    };
}

export function CheckoutView({ course }: CheckoutViewProps) {
    const thumbnailUrl = useConstructUrl(course.fileKey);
    const totalLessons = course.chapter.reduce((acc, chapter) => acc + chapter.lessons.length, 0);
    const amount = `$${course.price.toFixed(2)}`;

    return (
        <>
            <BackLink href={`/courses/${course.slug}`}>Volver al curso</BackLink>
            <h1 className="mb-6 text-2xl font-bold tracking-tight">Finalizar compra</h1>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
                <section className="lg:order-2">
                    <SectionHeading title="Resumen" />
                    <Card className="gap-4 px-4">
                        <div className="flex items-center gap-3">
                            <Image
                                src={thumbnailUrl}
                                alt=""
                                width={160}
                                height={160}
                                className="size-20 shrink-0 rounded-lg object-cover"
                            />
                            <div className="min-w-0">
                                <p className="text-[0.6875rem] font-semibold tracking-wide text-secondary-foreground uppercase">
                                    {categoryLabel(course.category)}
                                </p>
                                <p className="line-clamp-2 text-base leading-snug font-semibold">{course.title}</p>
                                <p className="mt-0.5 text-xs text-muted-foreground">
                                    {plural(totalLessons, "lección", "lecciones")} • {course.duration} h
                                </p>
                            </div>
                        </div>
                        <Separator />
                        <dl className="space-y-2">
                            <div className="flex justify-between text-muted-foreground">
                                <dt>Precio</dt>
                                <dd className="tabular-nums">{amount}</dd>
                            </div>
                            <div className="flex justify-between text-base font-semibold">
                                <dt>Total</dt>
                                <dd className="tabular-nums">{amount} USD</dd>
                            </div>
                        </dl>
                    </Card>
                </section>

                <section>
                    <SectionHeading title="Método de pago" />
                    <Card className="gap-4 px-4 md:px-6 md:py-6">
                        <p className="text-muted-foreground">
                            Paga con tu cuenta de PayPal o con tarjeta. El acceso se activa al confirmarse el pago.
                        </p>
                        {/* Los botones de PayPal solo tienen versión clara. */}
                        <div className="rounded-lg bg-white p-1 scheme-light">
                            <PayPalCheckout courseId={course.id} />
                        </div>
                    </Card>
                </section>
            </div>
        </>
    );
}
