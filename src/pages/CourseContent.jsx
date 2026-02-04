import { useParams } from "react-router-dom";
import { issueCertificate } from "../utils/certificate";

import {
  markLessonCompleted,
  getProgress,
  getCourseProgress,
} from "../utils/progress";

const courseContentData = {
  1: {
    title: "React for Beginners",
    lessons: [
      {
        id: 1,
        title: "Introduction to React",
        content: "React is a JavaScript library for building user interfaces.",
        videoId: "AegiGEJg7z4",
      },
      {
        id: 2,
        title: "Components & JSX",
        content: "Components are reusable pieces of UI written using JSX.",
        videoId: "ZWv_yxCKXMM",
      },
      {
        id: 3,
        title: "State and Props",
        content: "State manages data, props pass data between components.",
        videoId: "cK5gbGJjwPA",
      },
    ],
  },

  2: {
    title: "DBMS",
    lessons: [
      {
        id: 1,
        title: "Introduction to DBMS",
        content:
          "DBMS is used to store, manage, and retrieve data efficiently.",
        videoId: "6Iu45VZGQDk",
      },
      {
        id: 2,
        title: "SQL Basics",
        content: "SQL is used to query and manipulate relational databases.",
        videoId: "BPHAr4QGGVE",
      },
    ],
  },
  3: {
    title: "Opearating System",
    lessons: [
      {
        id: 1,
        title: "Introduction to Operating Systems",
        content:
          "Operating Systems manage computer hardware and software resources.",
        videoId: "vBURTt97EkA",
      },
      {
        id: 2,
        title: "Processes and Threads",
        content:
          "Processes are programs in execution; threads are smaller units within processes.",
        videoId: "OrM7nZcxXZU",
      },
    ],
  },
};

export default function CourseContent() {
  const { id } = useParams();
  const course = courseContentData[Number(id)];
  const progress = getProgress()[id] || [];
  if (!course) {
    return <h2 style={{ textAlign: "center" }}>Course content not found</h2>;
  }
  const percentage = getCourseProgress(id, course.lessons.length);
  // 🎓 Issue certificate automatically when course is completed
  if (percentage === 100) {
    issueCertificate(id, course.title, "Student");
  }

  return (
    <div className="dashboard">
      <h2 className="page-title" style={{ color: "yellow" }}>
        {course.title}
      </h2>
      <div style={{ marginBottom: "20px" }}>
        <p style={{ color: "pink" }}>Progress: {percentage}%</p>
        <div
          style={{ background: "#ddd", height: "10px", borderRadius: "5px" }}
        >
          <div
            style={{
              width: `${percentage}%`,
              height: "100%",
              background: "#4f46e5",
              borderRadius: "5px",
            }}
          />
        </div>
      </div>

      <div className="grid">
        {course.lessons.map((lesson) => {
          const completed = progress.includes(lesson.id);
          return (
            <div key={lesson.id} className="card">
              <h3>{lesson.title}</h3>

              {/* Video placeholder */}
              <div className="video-container">
                <div
                  style={{
                    position: "relative",
                    paddingBottom: "56.25%", // 16:9 ratio
                    height: 0,
                    marginBottom: "12px",
                    borderRadius: "8px",
                    overflow: "hidden",
                  }}
                >
                  <iframe
                    src={`https://www.youtube.com/embed/${lesson.videoId}`}
                    title={lesson.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                    }}
                  ></iframe>
                </div>
              </div>

              <p>{lesson.content}</p>

              <button
                className="btn"
                disabled={completed}
                onClick={() => {
                  markLessonCompleted(id, lesson.id);
                  window.location.reload();
                }}
              >
                {completed ? "Completed ✅" : "Mark as Completed"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
