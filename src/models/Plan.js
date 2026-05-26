const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema(
  {
    name: String,
    sets: Number,
    reps: Number,
    muscleGroup: String,
    cal: Number,
    w2_sets: Number,
    w2_reps: Number,
    w3_sets: Number,
    w3_reps: Number,
    w4_sets: Number,
    w4_reps: Number,
  },
  { _id: false }
);

const workoutDaySchema = new mongoose.Schema(
  {
    day: String,
    focus: String,
    exercises: [exerciseSchema],
  },
  { _id: false }
);

const mealSchema = new mongoose.Schema(
  {
    time: String,
    desc: String,
    cal: Number,
  },
  { _id: false }
);

const mealDaySchema = new mongoose.Schema(
  {
    day: String,
    meals: [mealSchema],
  },
  { _id: false }
);

const planSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    fitnessProfile: {
      age: Number,
      gender: String,
      height: Number,
      weight: Number,
      currentWeight: Number,
      goalWeight: Number,
      workoutFreq: Number,
      experience: String,
      activityLevel: String,
      workoutMode: String,
      dietType: String,
      restingBPM: Number,
      avgBPM: Number,
      maxBPM: Number,
      goal: String,
      bmi: Number,
      category: String,
    },
    workoutPlan: {
      type: {
        type: String,
      },
      weeklyWorkout: [workoutDaySchema],
    },
    nutritionPlan: {
      dailyCal: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
      weeklyDiet: [mealDaySchema],
    },
    generatedReport: {
      summary: String,
      predictions: {
        weightChange: String,
        calBurn: String,
        fitnessScore: String,
      },
      feedback: {
        difficulty: String,
        hydration: String,
        improvement: String,
      },
      pdfFileName: String,
      generatedAt: {
        type: Date,
        default: Date.now,
      },
    },
  },
  {
    timestamps: true,
    bufferCommands: false, // Disable buffering
  }
);

module.exports = mongoose.model("Plan", planSchema);
