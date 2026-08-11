const attemptModel = require("../models/attemptModel");

const VALID_OPTIONS = ["A", "B", "C", "D"];

async function listStudentExams() {
  return attemptModel.getPublishedExams();
}

async function startAttempt(examId, studentId) {
  const exam = await attemptModel.findExam(examId);

  if (!exam) {
    const error = new Error("Exam not found");
    error.status = 404;
    throw error;
  }

  if (exam.status !== "PUBLISHED") {
    const error = new Error("This exam is not available");
    error.status = 403;
    throw error;
  }

  let attempt = await attemptModel.findExistingAttempt(
    examId,
    studentId
  );

  if (attempt) {
    if (attempt.status === "SUBMITTED") {
      const error = new Error(
        "You have already submitted this exam"
      );
      error.status = 409;
      throw error;
    }

    return attempt;
  }

  const questions =
    await attemptModel.getQuestionsForAttempt(examId);

  attempt = await attemptModel.createAttempt(
    examId,
    studentId,
    questions.length
  );

  return attempt;
}

async function getAttempt(attemptId, studentId) {
  const attempt = await attemptModel.findAttempt(attemptId);

  if (!attempt) {
    const error = new Error("Attempt not found");
    error.status = 404;
    throw error;
  }

  if (attempt.student_id !== studentId) {
    const error = new Error("You do not own this attempt");
    error.status = 403;
    throw error;
  }

  const questions =
    await attemptModel.getQuestionsForAttempt(
      attempt.exam_id
    );

  const answers =
    await attemptModel.getAnswers(attemptId);

  const expiresAt = new Date(
    new Date(attempt.started_at).getTime() +
      attempt.duration_minutes * 60 * 1000
  ).toISOString();

  return {
    attempt,
    questions,
    answers,
    expiresAt,
    serverTime: new Date().toISOString(),
  };
}

async function saveAnswer(
  attemptId,
  studentId,
  questionId,
  selectedOption
) {
  const attempt = await attemptModel.findAttempt(attemptId);

  if (!attempt) {
    const error = new Error("Attempt not found");
    error.status = 404;
    throw error;
  }

  if (attempt.student_id !== studentId) {
    const error = new Error("You do not own this attempt");
    error.status = 403;
    throw error;
  }

  if (attempt.status === "SUBMITTED") {
    const error = new Error("Exam already submitted");
    error.status = 409;
    throw error;
  }

  if (!VALID_OPTIONS.includes(selectedOption)) {
    const error = new Error(
      "selectedOption must be A, B, C or D"
    );
    error.status = 400;
    throw error;
  }

  return attemptModel.saveAnswer(
    attemptId,
    questionId,
    selectedOption
  );
}

async function submitAttempt(attemptId, studentId) {
  const attempt = await attemptModel.findAttempt(attemptId);

  if (!attempt) {
    const error = new Error("Attempt not found");
    error.status = 404;
    throw error;
  }

  if (attempt.student_id !== studentId) {
    const error = new Error("You do not own this attempt");
    error.status = 403;
    throw error;
  }

  if (attempt.status === "SUBMITTED") {
    const error = new Error("Exam already submitted");
    error.status = 409;
    throw error;
  }

  const submitted =
    await attemptModel.submitAttempt(attemptId);

  return {
    attemptId: submitted.id,
    score: submitted.score,
    totalQuestions: submitted.total_questions,
    percentage:
      submitted.total_questions > 0
        ? Math.round(
            (submitted.score / submitted.total_questions) * 100
          )
        : 0,
    status: submitted.status,
    submittedAt: submitted.submitted_at,
  };
}

module.exports = {
  listStudentExams,
  startAttempt,
  getAttempt,
  saveAnswer,
  submitAttempt,
};