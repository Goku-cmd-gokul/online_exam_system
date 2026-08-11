const examModel = require("../models/examModel");

async function listExams() {
  return examModel.findAll();
}

async function getExam(id) {
  const exam = await examModel.findById(id);

  if (!exam) {
    const error = new Error("Exam not found");
    error.status = 404;
    throw error;
  }

  return exam;
}

async function createExam(data, userId) {
  if (!data.title || !data.durationMinutes) {
    const error = new Error(
      "Title and duration are required"
    );
    error.status = 400;
    throw error;
  }

  if (Number(data.durationMinutes) <= 0) {
    const error = new Error(
      "Duration must be greater than 0"
    );
    error.status = 400;
    throw error;
  }

  return examModel.createExam({
    ...data,
    durationMinutes: Number(data.durationMinutes),
    createdBy: userId,
  });
}

async function updateExam(id, data) {
  await getExam(id);

  return examModel.updateExam(id, {
    ...data,
    durationMinutes: Number(data.durationMinutes),
  });
}

async function deleteExam(id) {
  await getExam(id);
  return examModel.deleteExam(id);
}

module.exports = {
  listExams,
  getExam,
  createExam,
  updateExam,
  deleteExam,
};