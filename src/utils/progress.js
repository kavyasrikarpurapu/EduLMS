const PROGRESS_KEY = "lms_progress";

export const getProgress = () => {
  return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
};

export const markLessonCompleted = (courseId, lessonId) => {
  const progress = getProgress();

  if (!progress[courseId]) {
    progress[courseId] = [];
  }

  if (!progress[courseId].includes(lessonId)) {
    progress[courseId].push(lessonId);
  }

  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
};

export const getCourseProgress = (courseId, totalLessons) => {
  const progress = getProgress();
  const completed = progress[courseId]?.length || 0;
  return Math.round((completed / totalLessons) * 100);
};
export const getTotalCompletedLessons = () => {
  const progress = getProgress();
  let total = 0;

  Object.values(progress).forEach((lessons) => {
    total += lessons.length;
  });

  return total;
};
