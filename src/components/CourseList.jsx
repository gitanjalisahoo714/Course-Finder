import CourseCard from "./CourseCard";

const CourseList = ({ courses }) => {
  return (
    <div className="grid">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
};

export default CourseList;
