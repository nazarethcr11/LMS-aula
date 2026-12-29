import { getUserEnrollments } from "@/app/data/user/get-user-enrollments";
import { MyCoursesView } from "./_components/my-courses-view";

export default async function MyCoursesPage() {
    return <MyCoursesView enrollments={await getUserEnrollments()} />;
}
