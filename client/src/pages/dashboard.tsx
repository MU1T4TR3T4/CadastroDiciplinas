import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { type InsertCourse, type Course } from "@shared/schema";
import CourseForm from "@/components/CourseForm";
import CourseList from "@/components/CourseList";
import { GraduationCap, LogOut, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DashboardPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [courses, setCourses] = useState<Course[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("loggedInUser");
    if (!user) {
      setLocation("/");
      return;
    }
    setUsername(user);

    const savedCourses = localStorage.getItem("courses");
    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLocation("/");
  };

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
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-semibold">Sistema de Gestão Escolar</h1>
              <p className="text-sm text-muted-foreground">
                Bem-vindo, {username}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sair
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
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
      </main>

      <style>{`
        @media print {
          header button,
          main button {
            display: none !important;
          }
          .border,
          .shadow {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
}
