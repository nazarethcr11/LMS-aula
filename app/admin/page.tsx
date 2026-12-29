import { ChartAreaInteractive } from "@/components/sidebar/chart-area-interactive";
import { DataTable } from "@/components/sidebar/data-table";
import { SectionCards } from "@/components/sidebar/section-cards";

import { adminGetStats } from "@/app/data/admin/admin-get-stats";
import { adminGetSales } from "@/app/data/admin/admin-get-sales";
import { adminGetCoursesTable } from "@/app/data/admin/admin-get-courses-table";

export default async function AdminIndexPage() {
  const [stats, sales, courses] = await Promise.all([
    adminGetStats(),
    adminGetSales(),
    adminGetCoursesTable(),
  ]);

  return(
    <>
      <SectionCards data={stats} />
      <div className="px-4 lg:px-6">
        <ChartAreaInteractive data={sales} />
      </div>
      <DataTable data={courses} />
    </>
  )
}
