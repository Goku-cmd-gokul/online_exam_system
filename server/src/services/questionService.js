const { pool } = require("../config/database");
const questionModel = require("../models/questionModel");

const VALID_OPTIONS = ["A", "B", "C", "D"];

async function verifyExam(examId) {
  const result = await pool.query(
    "SELECT id FROM exams WHERE id = $1",
    [examId]
  );

  if (result.rows.length === 0) {
    const error = new Error("Exam not found");
    error.status = 404;
    throw error;
  }
}

function validateQuestion(data) {
  const required = [
    "examId",
    "questionText",
    "optionA",
    "optionB",
    "optionC",
    "optionD",
    "correctAnswer",
  ];

  for (const field of required) {
    if (!data[field]) {
      const error = new Error(`${field} is required`);
      error.status = 400;
      throw error;
    }
  }

  if (!VALID_OPTIONS.includes(data.correctAnswer)) {
    const error = new Error(
      "correctAnswer must be A, B, C or D"
    );
    error.status = 400;
    throw error;
  }
}

async function listByExam(examId) {
  await verifyExam(examId);
  return questionModel.findByExam(examId);
}

async function createQuestion(data) {
  validateQuestion(data);
  await verifyExam(data.examId);

  return questionModel.createQuestion(data);
}

async function updateQuestion(id, data) {
  const existing = await questionModel.findById(id);

  if (!existing) {
    const error = new Error("Question not found");
    error.status = 404;
    throw error;
  }

  validateQuestion({
    ...data,
    examId: existing.exam_id,
  });

  return questionModel.updateQuestion(id, data);
}

async function deleteQuestion(id) {
  const existing = await questionModel.findById(id);

  if (!existing) {
    const error = new Error("Question not found");
    error.status = 404;
    throw error;
  }

  return questionModel.deleteQuestion(id);
}

module.exports = {
  listByExam,
  createQuestion,
  updateQuestion,
  deleteQuestion,
};