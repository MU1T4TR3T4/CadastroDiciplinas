import CourseList from "../CourseList";
import { type Course } from "@shared/schema";

const mockCourses: Course[] = [
  {
    id: "1",
    course: "Sistemas de Informação",
    subject: "Programação Web",
    dayOfWeek: "Segunda-feira",
    time: "08:00",
    room: "A-101",
    maxStudents: 40,
  },
  {
    id: "2",
    course: "Direito",
    subject: "Direito Civil",
    dayOfWeek: "Terça-feira",
    time: "14:00",
    room: "B-203",
    maxStudents: 35,
  },
  {
    id: "3",
    course: "Administração",
    subject: "Gestão de Projetos",
    dayOfWeek: "Quarta-feira",
    time: "10:00",
    room: "C-305",
    maxStudents: 30,
  },
];

export default function CourseListExample() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <CourseList courses={mockCourses} />
    </div>
  );
}
