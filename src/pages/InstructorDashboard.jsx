export default function InstructorDashboard() {
  return (
    <div className="dashboard">
      <h2 className="page-title" style={{ color: "pink" }}>
        Instructor Dashboard
      </h2>

      <div className="stats-grid">
        <div className="card">
          <h3>Total Courses</h3>
          <p className="stat">3</p>
        </div>
        <div className="card">
          <h3>Total Students</h3>
          <p className="stat">120</p>
        </div>
        <div className="card">
          <h3>Pending Reviews</h3>
          <p className="stat">8</p>
        </div>
      </div>

      <h3 className="section-title" style={{ color: "pink" }}>
        My Courses
      </h3>
      <div className="grid">
        {["React Basics", "Node.js"].map((course, i) => (
          <div key={i} className="card">
            <h4>{course}</h4>
            <button className="btn" style={{ marginTop: "10px" }}>
              Manage
            </button>
          </div>
        ))}
      </div>

      <h3 className="section-title" style={{ color: "green" }}>
        Create New Course
      </h3>
      <div className="card" style={{ maxWidth: "400px" }}>
        <input className="input" placeholder="Course Title" />
        <textarea className="input" placeholder="Description"></textarea>
        <button className="btn">Create Course</button>
      </div>
    </div>
  );
}
