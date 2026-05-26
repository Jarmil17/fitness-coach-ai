const Plan = require("../models/Plan");
const ProgressLog = require("../models/ProgressLog");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");

const buildPhotoUrls = (files = []) =>
  files.map((file) => `/uploads/progress/${file.filename}`);

const parseTaskList = (value) => {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch (error) {
    return String(value)
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
};

const normalizeLogDate = (input) => {
  const base = input ? new Date(`${input}T00:00:00`) : new Date();
  base.setHours(0, 0, 0, 0);
  return base;
};


const upsertProgressLog = asyncHandler(async (req, res) => {
  const {
    logDate,
    planId,
    weight,
    waist,
    sleepHours,
    waterLiters,
    soreness,
    energyLevel,
    completedTasks,
    workoutCompleted,
  } = req.body;

  const normalizedDate = normalizeLogDate(logDate);
  const nextDay = new Date(normalizedDate);
  nextDay.setDate(nextDay.getDate() + 1);

  let plan = null;
  if (planId) {
    plan = await Plan.findOne({ _id: planId, user: req.user._id });
    if (!plan) {
      throw new ApiError(404, "Linked plan not found");
    }
  }

  const taskList = parseTaskList(completedTasks);
  const adherencePercent = Math.round((taskList.length / 6) * 100);

  const existingLog = await ProgressLog.findOne({
    user: req.user._id,
    logDate: { $gte: normalizedDate, $lt: nextDay },
  });

  const photoUrls = req.files?.length
    ? buildPhotoUrls(req.files)
    : existingLog?.bodyMetrics?.photoUrls || [];

  const payload = {
    user: req.user._id,
    plan: plan?._id || existingLog?.plan || null,
    logDate: normalizedDate,
    bodyMetrics: {
      weight: weight ? Number(weight) : existingLog?.bodyMetrics?.weight,
      waist: waist ? Number(waist) : existingLog?.bodyMetrics?.waist,
      photoUrls,
    },
    recovery: {
      sleepHours: sleepHours ? Number(sleepHours) : existingLog?.recovery?.sleepHours,
      waterLiters: waterLiters ? Number(waterLiters) : existingLog?.recovery?.waterLiters,
      soreness: soreness ? Number(soreness) : existingLog?.recovery?.soreness,
      energyLevel: energyLevel ? Number(energyLevel) : existingLog?.recovery?.energyLevel,
    },
    completedTasks: taskList,
    workoutCompleted:
      typeof workoutCompleted === "string"
        ? workoutCompleted === "true"
        : Boolean(workoutCompleted),
    adherencePercent,
  };

  const savedLog = existingLog
    ? await ProgressLog.findByIdAndUpdate(existingLog._id, payload, {
        new: true,
        runValidators: true,
      })
    : await ProgressLog.create(payload);
  const log = await ProgressLog.findById(savedLog._id).populate("plan", "title");

  res.status(200).json({
    success: true,
    message: "Progress log saved successfully",
    log,
  });
});

const getProgressLogs = asyncHandler(async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 30, 90);
  const logs = await ProgressLog.find({ user: req.user._id })
    .sort({ logDate: -1, updatedAt: -1 })
    .limit(limit)
    .populate("plan", "title");

  res.status(200).json({
    success: true,
    logs,
  });
});

const getLatestProgressLog = asyncHandler(async (req, res) => {
  const log = await ProgressLog.findOne({ user: req.user._id })
    .sort({ logDate: -1, updatedAt: -1 })
    .populate("plan", "title");

  res.status(200).json({
    success: true,
    log,
  });
});

module.exports = {
  upsertProgressLog,
  getProgressLogs,
  getLatestProgressLog,
};
