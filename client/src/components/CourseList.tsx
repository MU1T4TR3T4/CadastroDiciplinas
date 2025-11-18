import { type Course } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface CourseListProps {
  courses: Course[];
}

export default function CourseList({ courses }: CourseListProps) {
  if (courses.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">
            Nenhuma disciplina cadastrada ainda.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-medium">
          Disciplinas Cadastradas ({courses.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-medium">Curso</TableHead>
                <TableHead className="font-medium">Disciplina</TableHead>
                <TableHead className="font-medium">Dia</TableHead>
                <TableHead className="font-medium">Horário</TableHead>
                <TableHead className="font-medium">Sala</TableHead>
                <TableHead className="font-medium text-right">Vagas</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map((course) => (
                <TableRow key={course.id} data-testid={`row-course-${course.id}`}>
                  <TableCell className="font-medium">{course.course}</TableCell>
                  <TableCell>{course.subject}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{course.dayOfWeek}</Badge>
                  </TableCell>
                  <TableCell>{course.time}</TableCell>
                  <TableCell>{course.room}</TableCell>
                  <TableCell className="text-right">{course.maxStudents}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
