import CourseForm from "../CourseForm";

export default function CourseFormExample() {
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <CourseForm
        onSubmit={(course) => {
          console.log("Course submitted:", course);
        }}
      />
    </div>
  );
}
