const QUIZ_KEY = "quiz_completed";

export const markQuizCompleted = (courseId) => {
  const data = JSON.parse(localStorage.getItem(QUIZ_KEY)) || {};
  data[courseId] = true;
  localStorage.setItem(QUIZ_KEY, JSON.stringify(data));
};

export const isQuizCompleted = (courseId) => {
  const data = JSON.parse(localStorage.getItem(QUIZ_KEY)) || {};
  return data[courseId] === true;
};
