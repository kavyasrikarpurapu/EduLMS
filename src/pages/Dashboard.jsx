import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEnrolledCourses } from "../utils/enroll";
import { getCourseProgress, getTotalCompletedLessons } from "../utils/progress";
import { hasCertificate } from "../utils/certificate";

export default function Dashboard() {
  const navigate = useNavigate();
  const enrolledCourses = getEnrolledCourses();

  const totalLessonsMap = {
    1: 3,
    2: 2,
  };

  return (
    <div className="dashboard">
      <h2 className="page-title" style={{ color: "pink" }}>
        Student Dashboard
      </h2>

      {/* ===== Stats ===== */}
      <div className="stats-grid">
        <div className="card">
          <h3>Enrolled Courses</h3>
          <p className="stat">{enrolledCourses.length}</p>
        </div>

        <div className="card">
          <h3>Completed Lessons</h3>
          <p className="stat">{getTotalCompletedLessons()}</p>
        </div>

        <div className="card">
          <h3>Certificates</h3>
          <p className="stat">
            {enrolledCourses.filter((c) => hasCertificate(c.id)).length}
          </p>
        </div>
      </div>

      {/* ===== My Courses ===== */}
      <h2 className="section-title" style={{ color: "yellowgreen" }}>
        My Courses
      </h2>

      <div className="grid">
        {enrolledCourses.length === 0 && <p>No courses enrolled yet.</p>}

        {enrolledCourses.map((course) => {
          const progress = getCourseProgress(
            course.id,
            totalLessonsMap[course.id],
          );

          return (
            <div key={course.id} className="card">
              <h4>{course.title}</h4>
              <p>{course.description}</p>

              <p>Progress: {progress}%</p>

              <div className="progress">
                <div
                  className="progress-bar"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              <button
                className="btn"
                style={{ marginTop: "10px" }}
                onClick={() => navigate(`/course/${course.id}/content`)}
              >
                Continue Learning
              </button>

              {progress === 100 && hasCertificate(course.id) && (
                <button
                  className="btn secondary"
                  style={{ marginTop: "8px" }}
                  onClick={() => navigate(`/certificate/${course.id}`)}
                >
                  View Certificate 🎓
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
