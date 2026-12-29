import { adminGetCourse } from "@/app/data/admin/admin-get-course";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EditCourseForm } from "./_components/edit-course-form";
import { CourseStructure } from "./_components/course-structure";

type Params = Promise<{ courseId: string }>;

export default async function EditCoursePage({ params }: { params: Params }) {
    
    const { courseId } = await params;
    const data = await adminGetCourse(courseId);
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">
            Editar Curso: {" "}
            <span className="text-primary">{data.title}</span>
            </h1>

            <Tabs defaultValue="basic-info" className="w-full bg-muted border">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="basic-info">Información básica</TabsTrigger>
                    <TabsTrigger value="course-structure">Estructura del curso</TabsTrigger>
                </TabsList>
                <TabsContent value="basic-info" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle> Información básica</CardTitle>
                            <CardDescription> Brindar información general sobre el curso</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <EditCourseForm data={data} />
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="course-structure" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle> Estructura del curso</CardTitle>
                            <CardDescription> Organizar los contenidos del curso</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <CourseStructure data={data} />
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>


        </div>
    )
}