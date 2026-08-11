const express = require("express");

const authenticate = require("../middleware/authMiddleware");
const { requireStudent } = require("../middleware/roleMiddleware");

const attemptController = require("../controllers/attemptController");

const router = express.Router();

router.use(authenticate);
router.use(requireStudent);

// Student available exams
router.get("/exams", attemptController.listExams);

// Start an exam
router.post("/exams/:examId/start", attemptController.start);

// Get current attempt with questions
router.get("/:attemptId", attemptController.getAttempt);

// Save one answer
router.post("/:attemptId/answers", attemptController.saveAnswer);

// Submit exam and calculate score
router.post("/:attemptId/submit", attemptController.submit);

module.exports = router;