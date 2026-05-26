const mongoose = require("mongoose");

const progressLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    plan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Plan",
      default: null,
    },
    logDate: {
      type: Date,
      required: true,
      index: true,
    },
    bodyMetrics: {
      weight: Number,
      waist: Number,
      photoUrls: [String],
    },
    recovery: {
      sleepHours: Number,
      waterLiters: Number,
      soreness: Number,
      energyLevel: Number,
    },
    completedTasks: [String],
    workoutCompleted: {
      type: Boolean,
      default: false,
    },
    adherencePercent: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    bufferCommands: false, // Disable buffering
  }
);

progressLogSchema.index({ user: 1, logDate: -1 });

module.exports = mongoose.model("ProgressLog", progressLogSchema);
