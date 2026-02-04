const ENROLL_KEY = "lms_enrolled_courses";

export const getEnrolledCourses = () => {
  return JSON.parse(localStorage.getItem(ENROLL_KEY)) || [];
};

export const enrollCourse = (course) => {
  const courses = getEnrolledCourses();

  if (!courses.find((c) => c.id === course.id)) {
    courses.push(course);
    localStorage.setItem(ENROLL_KEY, JSON.stringify(courses));
  }
};

export const isEnrolled = (id) => {
  return getEnrolledCourses().some((c) => c.id === id);
};
