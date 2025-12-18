import { Link } from "react-router-dom";
import useBookmarks from "../context/useBookmarks";

const CourseCard = ({ course }) => {
  const { bookmarks, toggleBookmark } = useBookmarks();

  const isBookmarked = bookmarks.some((c) => c.id === course.id);

  return (
    <div className="card">
      <h3>{course.name}</h3>
      <p>{course.description}</p>
      <p>
        <strong>Category:</strong> {course.category}
      </p>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <Link to={`/courses/${course.id}`}>
          <button>View Details</button>
        </Link>

        <button onClick={() => toggleBookmark(course)}>
          {isBookmarked ? "★ Saved" : "☆ Save"}
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
