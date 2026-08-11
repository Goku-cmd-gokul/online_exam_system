const attemptService = require("../services/attemptService");

async function listExams(req, res, next) {
  try {
    const exams = await attemptService.listStudentExams();

    res.json({
      success: true,
      data: exams,
    });
  } catch (error) {
    next(error);
  }
}

async function start(req, res, next) {
  try {
    const attempt = await attemptService.startAttempt(
      req.params.examId,
      req.user.id
    );

    res.status(201).json({
      success: true,
      message: "Exam started successfully",
      data: attempt,
    });
  } catch (error) {
    next(error);
  }
}

async function getAttempt(req, res, next) {
  try {
    const result = await attemptService.getAttempt(
      req.params.attemptId,
      req.user.id
    );

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

async function saveAnswer(req, res, next) {
  try {
    const { questionId, selectedOption } = req.body;

    if (!questionId || !selectedOption) {
      return res.status(400).json({
        success: false,
        message: "questionId and selectedOption are required",
      });
    }

    const answer = await attemptService.saveAnswer(
      req.params.attemptId,
      req.user.id,
      questionId,
      selectedOption
    );

    res.json({
      success: true,
      message: "Answer saved successfully",
      data: answer,
    });
  } catch (error) {
    next(error);
  }
}

async function submit(req, res, next) {
  try {
    const result = await attemptService.submitAttempt(
      req.params.attemptId,
      req.user.id
    );

    res.json({
      success: true,
      message: "Exam submitted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listExams,
  start,
  getAttempt,
  saveAnswer,
  submit,
};