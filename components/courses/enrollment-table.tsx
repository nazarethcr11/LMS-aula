import Image from "next/image";
import Link from "next/link";
import type { UserEnrollmentType } from "@/app/data/user/get-user-enrollments";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { isComplete } from "@/lib/enrollment-progress";
import { categoryLabel, levelLabel } from "@/lib/labels";

export function EnrollmentTable({ enrollments }: { enrollments: UserEnrollmentType[] }) {
    return (
        <Card className="px-2 py-2">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Curso</TableHead>
                        <TableHead>Lecciones</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Nivel</TableHead>
                        <TableHead>Tema</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {enrollments.map((enrollment) => (
                        <EnrollmentRow key={enrollment.id} enrollment={enrollment} />
                    ))}
                </TableBody>
            </Table>
        </Card>
    );
}

function EnrollmentRow({ enrollment }: { enrollment: UserEnrollmentType }) {
    const { course, completedLessons, totalLessons, continueHref } = enrollment;
    const thumbnailUrl = useConstructUrl(course.fileKey);
    const complete = isComplete(enrollment);

    return (
        <TableRow>
            <TableCell>
                <Link href={continueHref} className="flex items-center gap-3 font-medium underline-offset-4 hover:underline">
                    <Image src={thumbnailUrl} alt="" width={64} height={64} className="size-9 shrink-0 rounded-md object-cover" />
                    <span className="max-w-56 truncate">{course.title}</span>
                </Link>
            </TableCell>
            <TableCell className="tabular-nums">
                {completedLessons}/{totalLessons}
            </TableCell>
            <TableCell>
                <Badge className={complete ? "bg-success text-success-foreground" : "bg-info text-info-foreground"}>
                    {complete ? "Completado" : "En curso"}
                </Badge>
            </TableCell>
            <TableCell>{levelLabel(course.level)}</TableCell>
            <TableCell>{categoryLabel(course.category)}</TableCell>
        </TableRow>
    );
}
