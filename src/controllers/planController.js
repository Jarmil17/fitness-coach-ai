const Plan = require("../models/Plan");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");

const buildPlanSummary = (plan) => ({
  _id: plan._id,
  title: plan.title,
  createdAt: plan.createdAt,
  fitnessProfile: plan.fitnessProfile,
  generatedReport: plan.generatedReport,
});

const savePlan = asyncHandler(async (req, res) => {
  const { title, fitnessProfile, workoutPlan, nutritionPlan, generatedReport } = req.body;

  if (!fitnessProfile || !workoutPlan || !nutritionPlan || !generatedReport) {
    throw new ApiError(
      400,
      "fitnessProfile, workoutPlan, nutritionPlan, and generatedReport are required"
    );
  }

  const planTitle =
    title ||
    `${fitnessProfile.goal?.replace(/_/g, " ") || "Fitness"} plan - ${new Date().toLocaleDateString()}`;

  const plan = await Plan.create({
    user: req.user._id,
    title: planTitle,
    fitnessProfile,
    workoutPlan,
    nutritionPlan,
    generatedReport,
  });

  res.status(201).json({
    success: true,
    message: "Plan saved successfully",
    plan,
  });
});

const getPlans = asyncHandler(async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 10, 50);
  const plans = await Plan.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(limit);

  res.status(200).json({
    success: true,
    plans,
    summaries: plans.map(buildPlanSummary),
  });
});

const getLatestPlan = asyncHandler(async (req, res) => {
  const plan = await Plan.findOne({ user: req.user._id }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    plan,
  });
});

const getPlanById = asyncHandler(async (req, res) => {
  const plan = await Plan.findOne({ _id: req.params.planId, user: req.user._id });

  if (!plan) {
    throw new ApiError(404, "Plan not found");
  }

  res.status(200).json({
    success: true,
    plan,
  });
});

module.exports = {
  savePlan,
  getPlans,
  getLatestPlan,
  getPlanById,
};
