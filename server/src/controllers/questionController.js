const questionService = require("../services/questionService");

async function listByExam(req, res, next) {
  try {
    const questions = await questionService.listByExam(
      req.params.examId
    );

    res.json({
      success: true,
      data: questions,
    });
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const question = await questionService.createQuestion(req.body);

    res.status(201).json({
      success: true,
      message: "Question created successfully",
      data: question,
    });
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const question = await questionService.updateQuestion(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      message: "Question updated successfully",
      data: question,
    });
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    const result = await questionService.deleteQuestion(
      req.params.id
    );

    res.json({
      success: true,
      message: "Question deleted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listByExam,
  create,
  update,
  remove,
};