import { useNavigate } from "react-router-dom";

const coursesData = [
  {
    id: 1,
    title: "React for Beginners",
    instructor: "John Doe",
    description: "Learn React from scratch with hooks and components.",
    duration: "6 Weeks",
    syllabus: ["JSX", "Components", "Hooks", "Props", "State"],
  },
  {
    id: 2,
    title: "Database Management Systems",
    instructor: "Dr. Smith",
    description: "Understand SQL, normalization, and transactions.",
    duration: "8 Weeks",
    syllabus: ["ER Model", "SQL", "Normalization", "Transactions"],
  },
  {
    id: 3,
    title: "Operating Systems",
    instructor: "Prof. Kumar",
    description: "Processes, memory management, and scheduling.",
    duration: "7 Weeks",
    syllabus: ["Processes", "Threads", "Memory", "Scheduling"],
  },
];

export default function Courses() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <h2 className="page-title" style={{ color: "pink" }}>
        Available Courses
      </h2>

      <div className="grid">
        {coursesData.map((course) => (
          <div key={course.id} className="card">
            <h3>{course.title}</h3>
            <p>
              <strong>Instructor:</strong> {course.instructor}
            </p>
            <p>{course.description}</p>

            <button
              className="btn"
              style={{ marginTop: "10px" }}
              onClick={() => navigate(`/courses/${course.id}`)}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export { coursesData };
