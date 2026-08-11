const examService = require("../services/examService");

async function list(req, res, next) {
  try {
    const exams = await examService.listExams();

    res.json({
      success: true,
      data: exams,
    });
  } catch (error) {
    next(error);
  }
}

async function get(req, res, next) {
  try {
    const exam = await examService.getExam(req.params.id);

    res.json({
      success: true,
      data: exam,
    });
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const exam = await examService.createExam(
      req.body,
      req.user.id
    );

    res.status(201).json({
      success: true,
      message: "Exam created successfully",
      data: exam,
    });
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const exam = await examService.updateExam(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      message: "Exam updated successfully",
      data: exam,
    });
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    const result = await examService.deleteExam(
      req.params.id
    );

    res.json({
      success: true,
      message: "Exam deleted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  list,
  get,
  create,
  update,
  remove,
};