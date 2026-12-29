import { prisma } from "@/lib/db";
import { requiredAdmin } from "./required-admin";
import { SalesData } from "@/utils/constants/dashboard/admin.types";

const MONTH_NAMES = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export async function adminGetSales(): Promise<SalesData[]> {
    await requiredAdmin();

    const now = new Date();
    const rangeStart = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const enrollments = await prisma.enrollment.findMany({
        where: {
            status: "Active",
            createdAt: { gte: rangeStart },
        },
        select: { amount: true, createdAt: true },
    });

    const months: SalesData[] = [];
    for (let i = 5; i >= 0; i--) {
        const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);

        const sales = enrollments
            .filter((e) => e.createdAt >= monthStart && e.createdAt < monthEnd)
            .reduce((acc, e) => acc + e.amount, 0);

        months.push({ month: MONTH_NAMES[monthStart.getMonth()], sales });
    }

    return months;
}
