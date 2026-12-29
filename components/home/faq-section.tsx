import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/courses/section-heading";
import { faqs } from "@/utils/constants/home/home.constants";

export function FaqSection() {
    return (
        <section>
            <SectionHeading title="Preguntas frecuentes" />
            <Card className="px-5 py-2">
                <Accordion multiple={false}>
                    {faqs.map((faq) => (
                        <AccordionItem key={faq.question} value={faq.question}>
                            <AccordionTrigger className="py-3.5">{faq.question}</AccordionTrigger>
                            <AccordionContent className="pb-4 text-muted-foreground">{faq.answer}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </Card>
        </section>
    );
}
