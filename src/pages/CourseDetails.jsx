import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { coursesData } from "./Courses";
import { enrollCourse, isEnrolled } from "../utils/enroll";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = coursesData.find((c) => c.id === parseInt(id));

  // ✅ safety check FIRST
  if (!course) {
    return <h2 style={{ textAlign: "center" }}>Course not found</h2>;
  }

  const [enrolled, setEnrolled] = useState(isEnrolled(course.id));

  const handleEnroll = () => {
    enrollCourse(course);
    setEnrolled(true);
  };

  return (
    <div className="dashboard">
      <h2 className="page-title" style={{ color: "yellow" }}>
        {course.title}
      </h2>

      <div className="card" style={{ maxWidth: "700px", margin: "auto" }}>
        <p>
          <strong>Instructor:</strong> {course.instructor}
        </p>
        <p>
          <strong>Duration:</strong> {course.duration}
        </p>
        <p>
          <strong>Description:</strong> {course.description}
        </p>

        <h3 className="section-title">Syllabus</h3>
        <ul>
          {course.syllabus.map((topic, i) => (
            <li key={i}>{topic}</li>
          ))}
        </ul>

        <button
          className="btn"
          style={{ marginTop: "20px" }}
          disabled={enrolled}
          onClick={handleEnroll}
        >
          {enrolled ? "Enrolled ✅" : "Enroll Now"}
        </button>
        {enrolled && (
          <button
            className="btn secondary"
            style={{ marginTop: "10px" }}
            onClick={() => navigate("/dashboard")}
          >
            Go to Dashboard
          </button>
        )}
      </div>
    </div>
  );
}
