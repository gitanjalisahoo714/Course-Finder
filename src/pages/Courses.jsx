import { useState } from "react";
import courses from "../data/courses";
import SearchBar from "../components/SearchBar";
import CourseList from "../components/CourseList";

const Courses = () => {
  const [search, setSearch] = useState("");

  const filtered = courses.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <h1>Courses</h1>
      <SearchBar searchTerm={search} setSearchTerm={setSearch} />
      <CourseList courses={filtered} />
    </div>
  );
};

export default Courses;
