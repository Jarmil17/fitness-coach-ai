const express = require("express");

const {
  savePlan,
  getPlans,
  getLatestPlan,
  getPlanById,
} = require("../controllers/planController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware);
router.post("/", savePlan);
router.get("/", getPlans);
router.get("/latest", getLatestPlan);
router.get("/:planId", getPlanById);

module.exports = router;
