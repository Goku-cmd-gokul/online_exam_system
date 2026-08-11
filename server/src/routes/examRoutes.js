const express = require("express");

const authenticate = require("../middleware/authMiddleware");
const { requireAdmin } = require("../middleware/roleMiddleware");

const examController = require("../controllers/examController");

const router = express.Router();

router.use(authenticate);
router.use(requireAdmin);

router.get("/", examController.list);
router.get("/:id", examController.get);
router.post("/", examController.create);
router.put("/:id", examController.update);
router.delete("/:id", examController.remove);

module.exports = router;