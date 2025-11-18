import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { type InsertCourse, type Course } from "@shared/schema";
import CourseForm from "@/components/CourseForm";
import CourseList from "@/components/CourseList";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DashboardPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [courses, setCourses] = useState<Course[]>([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("loggedInUser");
    if (!user) {
      setLocation("/");
      return;
    }

    const savedCourses = localStorage.getItem("courses");
    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    }
  }, [setLocation]);

  const handleSubmit = (courseData: InsertCourse) => {
    const newCourse: Course = {
      ...courseData,
      id: crypto.randomUUID(),
    };

    const updatedCourses = [...courses, newCourse];
    setCourses(updatedCourses);
    localStorage.setItem("courses", JSON.stringify(updatedCourses));

    toast({
      title: "Disciplina cadastrada com sucesso!",
      description: `${courseData.subject} foi adicionada ao sistema.`,
    });

    setShowForm(false);
  };

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {!showForm ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-semibold">Disciplinas</h2>
              <Button
                onClick={() => setShowForm(true)}
                data-testid="button-create-course"
              >
                <Plus className="h-4 w-4 mr-2" />
                Criar Nova Disciplina
              </Button>
            </div>
            <CourseList courses={courses} />
          </>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-semibold">Nova Disciplina</h2>
              <Button
                variant="outline"
                onClick={() => setShowForm(false)}
                data-testid="button-cancel"
              >
                Cancelar
              </Button>
            </div>
            <div className="max-w-2xl">
              <CourseForm onSubmit={handleSubmit} />
            </div>
          </>
        )}
      </div>

      <style>{`
        @media print {
          button {
            display: none !important;
          }
          [data-sidebar] {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
