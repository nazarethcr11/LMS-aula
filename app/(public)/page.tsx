import { getAllCourses } from "@/app/data/course/get-all-courses";
import { getSessionUser } from "@/app/data/user/get-session-user";
import { getUserEnrollments } from "@/app/data/user/get-user-enrollments";
import { HomeView } from "@/components/home/home-view";

export default async function Home() {
    const user = await getSessionUser();
    const [courses, enrollments] = await Promise.all([
        getAllCourses(),
        user ? getUserEnrollments() : [],
    ]);
    const userName = user && (user.name.split(" ")[0] || user.email.split("@")[0]);

    return <HomeView userName={userName} courses={courses} enrollments={enrollments} />;
}
