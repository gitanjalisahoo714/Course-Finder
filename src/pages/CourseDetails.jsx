import { useParams, Link } from "react-router-dom";
import courses from "../data/courses";

const CourseDetails = () => {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="page">
        <h2>Course not found</h2>
        <Link to="/courses">
          <button>Back to Courses</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>{course.name}</h1>
      <p>{course.longDescription}</p>

      <div style={{ marginTop: "20px" }}>
        <p>
          <strong>Category:</strong> {course.category}
        </p>
        <p>
          <strong>Level:</strong> {course.level}
        </p>
        <p>
          <strong>Duration:</strong> {course.duration}
        </p>
        <p>
          <strong>Instructor:</strong> {course.instructor}
        </p>
        <p>
          <strong>Rating:</strong> {course.rating} / 5
        </p>
        <p>
          <strong>Price:</strong> {course.price}
        </p>
      </div>

      <div style={{ marginTop: "24px" }}>
        <Link to="/courses">
          <button>← Back to Courses</button>
        </Link>
      </div>
    </div>
  );
};

export default CourseDetails;
