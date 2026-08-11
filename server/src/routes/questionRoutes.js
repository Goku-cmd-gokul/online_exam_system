const express = require("express");

const authenticate = require("../middleware/authMiddleware");
const { requireAdmin } = require("../middleware/roleMiddleware");
const questionController = require("../controllers/questionController");

const router = express.Router();

router.use(authenticate);
router.use(requireAdmin);

router.get("/exam/:examId", questionController.listByExam);
router.post("/", questionController.create);
router.put("/:id", questionController.update);
router.delete("/:id", questionController.remove);

module.exports = router;