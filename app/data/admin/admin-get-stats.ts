import { prisma } from "@/lib/db";
import { requiredAdmin } from "./required-admin";
import { DashboardStats } from "@/utils/constants/dashboard/admin.types";

function formatTrend(current: number, previous: number) {
    if (previous === 0) {
        return current === 0 ? "0%" : "+100%";
    }
    const change = ((current - previous) / previous) * 100;
    const sign = change >= 0 ? "+" : "";
    return `${sign}${change.toFixed(1)}%`;
}

export async function adminGetStats(): Promise<DashboardStats[]> {
    await requiredAdmin();

    const now = new Date();
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const [enrollments, courses] = await Promise.all([
        prisma.enrollment.findMany({
            where: { status: "Active" },
            select: { amount: true, userId: true, createdAt: true },
        }),
        prisma.course.findMany({
            select: { createdAt: true },
        }),
    ]);

    const isThisMonth = (date: Date) => date >= startOfThisMonth;
    const isLastMonth = (date: Date) => date >= startOfLastMonth && date < startOfThisMonth;

    const sumAmount = (rows: typeof enrollments) => rows.reduce((acc, e) => acc + e.amount, 0);
    const uniqueStudentCount = (rows: typeof enrollments) => new Set(rows.map((e) => e.userId)).size;

    const enrollmentsThisMonth = enrollments.filter((e) => isThisMonth(e.createdAt));
    const enrollmentsLastMonth = enrollments.filter((e) => isLastMonth(e.createdAt));

    const revenue = sumAmount(enrollments);
    const revenueTrend = formatTrend(sumAmount(enrollmentsThisMonth), sumAmount(enrollmentsLastMonth));

    const courseCountThisMonth = courses.filter((c) => isThisMonth(c.createdAt)).length;
    const courseCountLastMonth = courses.filter((c) => isLastMonth(c.createdAt)).length;
    const courseTrend = formatTrend(courseCountThisMonth, courseCountLastMonth);

    const studentsThisMonth = uniqueStudentCount(enrollmentsThisMonth);
    const studentsLastMonth = uniqueStudentCount(enrollmentsLastMonth);
    const studentTrend = formatTrend(studentsThisMonth, studentsLastMonth);

    const salesTrend = formatTrend(enrollmentsThisMonth.length, enrollmentsLastMonth.length);

    return [
        {
            title: "Ingresos totales",
            value: `$${revenue}`,
            description: `${revenueTrend} respecto al mes anterior`,
            trend: revenueTrend,
        },
        {
            title: "Cursos",
            value: courses.length.toString(),
            description: `+${courseCountThisMonth} nuevos este mes`,
            trend: courseTrend,
        },
        {
            title: "Estudiantes",
            value: uniqueStudentCount(enrollments).toString(),
            description: `+${studentsThisMonth} este mes`,
            trend: studentTrend,
        },
        {
            title: "Ventas",
            value: enrollments.length.toString(),
            description: `+${enrollmentsThisMonth.length} este mes`,
            trend: salesTrend,
        },
    ];
}
