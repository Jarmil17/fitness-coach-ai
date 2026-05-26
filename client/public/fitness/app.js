/* ===================================================
   PERSONALIZED FITNESS COACH AI — APPLICATION LOGIC
   =================================================== */

// API key is secured on the backend — no secrets in the browser
// Stores current user data globally for AI context
const AUTH_TOKEN_KEY = 'fitness_ai_token';
const LOGIN_ROUTE = '/login';

window.authUser = null;
window.currentUserData = null;
window.weeklyPlan = null;
window.savedPlans = [];
window.progressLogs = [];
window.currentPlanRecord = null;

async function verifyDashboardSession() {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);

    if (!token) {
        window.location.replace(LOGIN_ROUTE);
        return false;
    }

    try {
        const res = await fetch('/api/auth/me', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!res.ok) {
            throw new Error('Invalid session');
        }

        const data = await res.json();
        window.authUser = data.user;

        const authUserName = document.getElementById('authUserName');
        if (authUserName) {
            authUserName.textContent = data.user.name;
        }

        document.body.classList.remove('auth-pending');
        document.body.classList.add('auth-ready');
        return true;
    } catch (error) {
        localStorage.removeItem(AUTH_TOKEN_KEY);
        window.location.replace(LOGIN_ROUTE);
        return false;
    }
}

async function logoutDashboardUser() {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);

    try {
        if (token) {
            await fetch('/api/auth/logout', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        }
    } finally {
        localStorage.removeItem(AUTH_TOKEN_KEY);
        window.location.replace(LOGIN_ROUTE);
    }
}

const dashboardLogoutBtn = document.getElementById('dashboardLogoutBtn');
if (dashboardLogoutBtn) {
    dashboardLogoutBtn.addEventListener('click', logoutDashboardUser);
}

const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
if (mobileLogoutBtn) {
    mobileLogoutBtn.addEventListener('click', logoutDashboardUser);
}

function getAuthToken() {
    return localStorage.getItem(AUTH_TOKEN_KEY);
}

async function authRequest(url, options = {}) {
    const token = getAuthToken();
    const headers = { ...(options.headers || {}) };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    if (options.body && !options.isFormData && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
    }

    const response = await fetch(url, {
        ...options,
        headers,
    });

    if (response.status === 401) {
        localStorage.removeItem(AUTH_TOKEN_KEY);
        window.location.replace(LOGIN_ROUTE);
        throw new Error('Your session has expired. Please log in again.');
    }

    return response;
}

function getLocalDateKey(dateValue = new Date()) {
    const date = new Date(dateValue);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function getTodayDateString() {
    return getLocalDateKey();
}

function formatDisplayDate(dateValue, options = { month: 'short', day: 'numeric', year: 'numeric' }) {
    return new Date(dateValue).toLocaleDateString('en-US', options);
}

function formatDisplayDateTime(dateValue) {
    return new Date(dateValue).toLocaleString();
}

// ===== NAVIGATION =====
function navigateTo(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    const page = document.getElementById('page-' + pageId);
    if (page) {
        page.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const navItem = document.querySelector(`.nav-item[data-page="${pageId}"]`);
    if (navItem) navItem.classList.add('active');

    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('active');
}

document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(item.dataset.page);
    });
});

const menuToggle = document.getElementById('menuToggle');
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
        document.getElementById('sidebarOverlay').classList.toggle('active');
    });
}

const overlay = document.getElementById('sidebarOverlay');
if (overlay) {
    overlay.addEventListener('click', () => {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('sidebarOverlay').classList.remove('active');
    });
}


// ===== LOADING SCREEN =====
function showLoading() {
    return new Promise((resolve) => {
        const screen = document.getElementById('loading-screen');
        const bar = screen.querySelector('.loading-bar');
        const steps = screen.querySelectorAll('.step');

        screen.classList.remove('hidden');
        screen.classList.add('visible');
        bar.style.width = '0%';
        steps.forEach(s => s.classList.remove('active'));
        steps[0].classList.add('active');

        const totalDuration = 4000;
        const stepTimings = [0, 1000, 2000, 3000];

        stepTimings.forEach((time, i) => {
            setTimeout(() => {
                steps.forEach(s => s.classList.remove('active'));
                steps[i].classList.add('active');
                bar.style.width = ((i + 1) / steps.length * 100) + '%';
            }, time);
        });

        setTimeout(() => {
            screen.classList.add('hidden');
            screen.classList.remove('visible');
            resolve();
        }, totalDuration);
    });
}


// ===== ML-POWERED AI ENGINE =====
function calculateBMI(weight, height) { return weight / (height * height); }
function getBMICategory(bmi) {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
}
function calculateBMR(weight, height, age, gender) {
    const heightCm = height * 100;
    return (gender === 'male')
        ? 10 * weight + 6.25 * heightCm - 5 * age + 5
        : 10 * weight + 6.25 * heightCm - 5 * age - 161;
}
function getActivityMultiplier(level) {
    const multipliers = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, extra: 1.9 };
    return multipliers[level] || 1.55;
}
function calculateTDEE(bmr, activityLevel) { return bmr * getActivityMultiplier(activityLevel); }

function predictCaloriesBurned(formData, bmi) {
    const model = ML_MODELS.caloriesModel;
    const expEnc = { beginner: 0, intermediate: 1, advanced: 2 };
    const genderEnc = formData.gender === 'male' ? 1 : 0;
    const fatPct = bmi > 30 ? 32 : bmi > 25 ? 26 : 22;
    const sessionDur = 1.25;
    const avgBPM = formData.avgBPM || 144;
    const maxBPM = formData.maxBPM || 180;
    const restingBPM = formData.restingBPM || 62;
    const weight = formData.weight;
    const height = formData.height;
    const age = formData.age;
    const freq = formData.workoutFreq || 4;
    const expVal = expEnc[formData.experience] || 0;
    const leanMass = weight * (1 - fatPct / 100);
    const fatMass = weight * (fatPct / 100);
    const currentWeight = formData.currentWeight || weight;
    const goalWeight = formData.goalWeight || weight;
    const waist = formData.waistCm || (bmi > 25 ? 95 : 85);
    const neck = formData.neckCm || 37;
    const arm = formData.armCm || 32;
    const thigh = formData.thighCm || 57;

    const values = {
        'Age': age, 'Weight (kg)': weight, 'Height (m)': height,
        'Max_BPM': maxBPM, 'Avg_BPM': avgBPM, 'Resting_BPM': restingBPM,
        'Session_Duration (hours)': sessionDur, 'Workout_Frequency (days/week)': freq,
        'Experience_enc': expVal, 'BMI_clean': bmi,
        'Gender_enc': genderEnc, 'Fat_Percentage': fatPct,
        'duration_x_avgbpm': sessionDur * avgBPM,
        'duration_x_weight': sessionDur * weight,
        'duration_x_maxbpm': sessionDur * maxBPM,
        'bmi_x_duration': bmi * sessionDur,
        'weight_x_avgbpm': weight * avgBPM,
        'age_x_duration': age * sessionDur,
        'hr_reserve': maxBPM - restingBPM,
        'hr_ratio': avgBPM / (maxBPM || 1),
        'lean_mass': leanMass,
        'fat_mass': fatMass,
        'bmi_x_fat': bmi * fatPct,
        'Water_Intake (liters)': weight * 0.035,
        'Current_Weight_kg': currentWeight,
        'Goal_Weight_kg': goalWeight,
        'Waist_cm': waist, 'Neck_cm': neck, 'Arm_cm': arm, 'Thigh_cm': thigh,
        'weight_goal_diff': currentWeight - goalWeight,
        'waist_to_height': waist / (height * 100)
    };
    let pred = model.intercept;
    model.features.forEach(f => pred += (values[f] !== undefined ? values[f] : (model.featureMeans[f] || 0)) * model.coefficients[f]);
    if (model.corrections) {
        const bins = Object.keys(model.corrections).map(Number).sort((a, b) => a - b);
        let closestBin = bins[0], minDist = Math.abs(sessionDur - closestBin);
        bins.forEach(b => { const d = Math.abs(sessionDur - b); if (d < minDist) { minDist = d; closestBin = b; } });
        pred += model.corrections[closestBin] || 0;
    }
    return Math.max(200, Math.round(pred));
}

function predictWorkoutType(formData, bmi) {
    const classifier = ML_MODELS.workoutClassifier;
    const expEnc = { beginner: 0, intermediate: 1, advanced: 2 };
    const genderEnc = formData.gender === 'male' ? 1 : 0;
    const fatPct = bmi > 30 ? 32 : bmi > 25 ? 26 : 22;
    const sessionDur = 1.25;
    const avgBPM = formData.avgBPM || 144;
    const maxBPM = formData.maxBPM || 180;
    const restingBPM = formData.restingBPM || 62;
    const weight = formData.weight;
    const height = formData.height;
    const age = formData.age;
    const freq = formData.workoutFreq || 4;
    const expVal = expEnc[formData.experience] || 0;
    const leanMass = weight * (1 - fatPct / 100);
    const fatMass = weight * (fatPct / 100);
    const currentWeight = formData.currentWeight || weight;
    const goalWeight = formData.goalWeight || weight;
    const waist = formData.waistCm || (bmi > 25 ? 95 : 85);
    const neck = formData.neckCm || 37;
    const arm = formData.armCm || 32;
    const thigh = formData.thighCm || 57;
    const calBurned = predictCaloriesBurned(formData, bmi);

    const userVal = {
        'Age': age, 'Gender_enc': genderEnc,
        'Weight (kg)': weight, 'Height (m)': height, 'BMI_clean': bmi,
        'Fat_Percentage': fatPct, 'Experience_enc': expVal,
        'Workout_Frequency (days/week)': freq, 'Resting_BPM': restingBPM,
        'Avg_BPM': avgBPM, 'Max_BPM': maxBPM,
        'Session_Duration (hours)': sessionDur, 'Calories_Burned': calBurned,
        'duration_x_avgbpm': sessionDur * avgBPM,
        'duration_x_weight': sessionDur * weight,
        'duration_x_maxbpm': sessionDur * maxBPM,
        'hr_reserve': maxBPM - restingBPM,
        'hr_ratio': avgBPM / (maxBPM || 1),
        'lean_mass': leanMass, 'fat_mass': fatMass,
        'bmi_x_fat': bmi * fatPct,
        'bmi_x_duration': bmi * sessionDur,
        'weight_x_avgbpm': weight * avgBPM,
        'age_x_duration': age * sessionDur,
        'Water_Intake (liters)': weight * 0.035,
        'Current_Weight_kg': currentWeight, 'Goal_Weight_kg': goalWeight,
        'Waist_cm': waist, 'Neck_cm': neck, 'Arm_cm': arm, 'Thigh_cm': thigh,
        'weight_goal_diff': currentWeight - goalWeight,
        'waist_to_height': waist / (height * 100),
        'Difficulty_enc': expVal
    };

    let bestCls = classifier.classes[0], minCDist = Infinity;
    const useRefined = classifier.refinedCentroids && classifier.scalerStd;
    classifier.classes.forEach(cls => {
        let dist = 0;
        const centroid = useRefined ? classifier.refinedCentroids[cls].center : classifier.centroids[cls];
        classifier.featureNames.forEach(f => {
            const uv = userVal[f] !== undefined ? userVal[f] : 0;
            const cv = centroid[f] || 0;
            const std = (useRefined && classifier.scalerStd[f]) ? classifier.scalerStd[f] : 1;
            const imp = classifier.importances[f] || 0.01;
            const diff = (uv - cv) / (std || 1);
            dist += imp * diff * diff;
        });
        if (dist < minCDist) { minCDist = dist; bestCls = cls; }
    });
    return bestCls;
}

function predictNutrition(formData, bmi) {
    const nutrition = {};
    const expEnc = { beginner: 0, intermediate: 1, advanced: 2 };
    const genderEnc = formData.gender === 'male' ? 1 : 0;
    const fatPct = bmi > 30 ? 32 : bmi > 25 ? 26 : 22;
    const weight = formData.weight;
    const height = formData.height;
    const age = formData.age;
    const freq = formData.workoutFreq || 4;
    const expVal = expEnc[formData.experience] || 0;
    const leanMass = weight * (1 - fatPct / 100);
    const fatMass = weight * (fatPct / 100);
    const currentWeight = formData.currentWeight || weight;
    const goalWeight = formData.goalWeight || weight;
    const waist = formData.waistCm || (bmi > 25 ? 95 : 85);
    const neck = formData.neckCm || 37;
    const arm = formData.armCm || 32;
    const thigh = formData.thighCm || 57;

    const val = {
        'Weight (kg)': weight, 'Height (m)': height, 'Age': age,
        'Gender_enc': genderEnc, 'BMI_clean': bmi,
        'Workout_Frequency (days/week)': freq, 'Experience_enc': expVal,
        'Fat_Percentage': fatPct,
        'Physical exercise': 0.01,
        'Daily meals frequency': 3.0,
        'lean_mass': leanMass, 'fat_mass': fatMass,
        'weight_x_freq': weight * freq,
        'bmi_x_experience': bmi * expVal,
        'height_x_weight': height * weight,
        'age_x_weight': age * weight,
        'lean_mass_x_freq': leanMass * freq,
        'waist_to_height': waist / (height * 100),
        'Current_Weight_kg': currentWeight, 'Goal_Weight_kg': goalWeight,
        'Waist_cm': waist, 'Neck_cm': neck, 'Arm_cm': arm, 'Thigh_cm': thigh,
        'weight_goal_diff': currentWeight - goalWeight,
        'Resting_BPM': formData.restingBPM || 62,
        'Water_Intake (liters)': weight * 0.035,
        'Session_Duration (hours)': 1.25,
        'Calories_Burned': predictCaloriesBurned(formData, bmi)
    };
    ['Calories', 'Proteins', 'Carbs', 'Fats'].forEach(target => {
        const m = ML_MODELS.nutritionModels[target];
        let p = m.intercept;
        Object.keys(m.coefs).forEach(k => p += (val[k] !== undefined ? val[k] : 0) * m.coefs[k]);
        nutrition[target] = Math.max(0, Math.round(p));
    });
    return nutrition;
}

// ===== STRUCTURED EXERCISE DATABASE =====
// Deterministic, rule-based — no ML classification
const GYM_DB = {
    Push: [
        { name: 'Barbell Bench Press', sets: 4, reps: 10, muscleGroup: 'Chest', cal: 85 },
        { name: 'Incline Dumbbell Press', sets: 3, reps: 12, muscleGroup: 'Upper Chest', cal: 70 },
        { name: 'Overhead Press', sets: 4, reps: 8, muscleGroup: 'Shoulders', cal: 75 },
        { name: 'Cable Flyes', sets: 3, reps: 14, muscleGroup: 'Chest', cal: 55 },
        { name: 'Tricep Pushdowns', sets: 3, reps: 12, muscleGroup: 'Triceps', cal: 45 },
        { name: 'Lateral Raises', sets: 3, reps: 15, muscleGroup: 'Shoulders', cal: 40 },
        { name: 'Dumbbell Shoulder Press', sets: 3, reps: 10, muscleGroup: 'Shoulders', cal: 65 },
        { name: 'Close-Grip Bench Press', sets: 3, reps: 10, muscleGroup: 'Triceps', cal: 60 }
    ],
    Pull: [
        { name: 'Barbell Rows', sets: 4, reps: 10, muscleGroup: 'Back', cal: 80 },
        { name: 'Lat Pulldowns', sets: 3, reps: 12, muscleGroup: 'Lats', cal: 65 },
        { name: 'Seated Cable Rows', sets: 3, reps: 12, muscleGroup: 'Mid Back', cal: 60 },
        { name: 'Face Pulls', sets: 3, reps: 15, muscleGroup: 'Rear Delts', cal: 40 },
        { name: 'Barbell Curls', sets: 3, reps: 12, muscleGroup: 'Biceps', cal: 45 },
        { name: 'Hammer Curls', sets: 3, reps: 12, muscleGroup: 'Biceps', cal: 40 },
        { name: 'Deadlifts', sets: 4, reps: 6, muscleGroup: 'Back / Posterior Chain', cal: 110 },
        { name: 'Reverse Flyes', sets: 3, reps: 14, muscleGroup: 'Rear Delts', cal: 35 }
    ],
    Legs: [
        { name: 'Barbell Squats', sets: 4, reps: 10, muscleGroup: 'Quads', cal: 110 },
        { name: 'Romanian Deadlifts', sets: 4, reps: 10, muscleGroup: 'Hamstrings', cal: 95 },
        { name: 'Leg Press', sets: 3, reps: 12, muscleGroup: 'Quads', cal: 85 },
        { name: 'Walking Lunges', sets: 3, reps: 12, muscleGroup: 'Quads / Glutes', cal: 75 },

        { name: 'Calf Raises', sets: 4, reps: 16, muscleGroup: 'Calves', cal: 40 },
        { name: 'Hip Thrusts', sets: 4, reps: 12, muscleGroup: 'Glutes', cal: 85 },
        { name: 'Bulgarian Split Squats', sets: 3, reps: 10, muscleGroup: 'Quads / Glutes', cal: 75 }
    ],
    Core: [
        { name: 'Cable Crunches', sets: 3, reps: 15, muscleGroup: 'Abs', cal: 40 },
        { name: 'Hanging Leg Raises', sets: 3, reps: 12, muscleGroup: 'Lower Abs', cal: 50 },
        { name: 'Ab Wheel Rollouts', sets: 3, reps: 10, muscleGroup: 'Abs', cal: 45 },
        { name: 'Russian Twists', sets: 3, reps: 20, muscleGroup: 'Obliques', cal: 40 },
        { name: 'Plank Hold', sets: 3, reps: 60, muscleGroup: 'Core', cal: 35 },
        { name: 'Woodchoppers', sets: 3, reps: 12, muscleGroup: 'Obliques', cal: 40 }
    ],
    Conditioning: [
        { name: 'Battle Ropes', sets: 5, reps: 30, muscleGroup: 'Full Body', cal: 90 },
        { name: 'Box Jumps', sets: 4, reps: 12, muscleGroup: 'Legs / Cardio', cal: 80 },
        { name: 'Kettlebell Swings', sets: 4, reps: 15, muscleGroup: 'Posterior Chain', cal: 85 },
        { name: 'Sled Push', sets: 4, reps: 1, muscleGroup: 'Full Body', cal: 95 },
        { name: 'Burpees', sets: 4, reps: 10, muscleGroup: 'Full Body', cal: 75 },
        { name: 'Rowing Machine', sets: 3, reps: 1, muscleGroup: 'Full Body / Cardio', cal: 100 },
        { name: 'Treadmill Intervals', sets: 1, reps: 1, muscleGroup: 'Cardio', cal: 200 },
        { name: 'Cycling', sets: 1, reps: 1, muscleGroup: 'Legs / Cardio', cal: 180 }
    ]
};

const BW_DB = {
    Push: [
        { name: 'Push-ups', sets: 4, reps: 15, muscleGroup: 'Chest', cal: 60 },
        { name: 'Diamond Push-ups', sets: 3, reps: 12, muscleGroup: 'Triceps', cal: 55 },
        { name: 'Pike Push-ups', sets: 3, reps: 10, muscleGroup: 'Shoulders', cal: 50 },
        { name: 'Dips (chair)', sets: 3, reps: 12, muscleGroup: 'Triceps / Chest', cal: 55 },
        { name: 'Wide Push-ups', sets: 3, reps: 14, muscleGroup: 'Chest', cal: 55 },
        { name: 'Decline Push-ups', sets: 3, reps: 12, muscleGroup: 'Upper Chest', cal: 50 },
        { name: 'Archer Push-ups', sets: 3, reps: 8, muscleGroup: 'Chest / Triceps', cal: 55 },
        { name: 'Hindu Push-ups', sets: 3, reps: 10, muscleGroup: 'Shoulders / Chest', cal: 50 }
    ],
    Pull: [
        { name: 'Pull-ups', sets: 4, reps: 8, muscleGroup: 'Lats', cal: 65 },
        { name: 'Inverted Rows', sets: 3, reps: 12, muscleGroup: 'Back', cal: 50 },
        { name: 'Chin-ups', sets: 3, reps: 8, muscleGroup: 'Biceps / Lats', cal: 60 },
        { name: 'Superman Holds', sets: 3, reps: 12, muscleGroup: 'Lower Back', cal: 40 },
        { name: 'Resistance Band Rows', sets: 3, reps: 15, muscleGroup: 'Mid Back', cal: 45 },
        { name: 'Towel Curls', sets: 3, reps: 15, muscleGroup: 'Biceps', cal: 35 },
        { name: 'Face Pulls (band)', sets: 3, reps: 15, muscleGroup: 'Rear Delts', cal: 35 },
        { name: 'Doorframe Rows', sets: 3, reps: 12, muscleGroup: 'Back', cal: 40 }
    ],
    Legs: [
        { name: 'Bodyweight Squats', sets: 4, reps: 20, muscleGroup: 'Quads', cal: 80 },
        { name: 'Lunges', sets: 4, reps: 14, muscleGroup: 'Quads / Glutes', cal: 75 },
        { name: 'Glute Bridges', sets: 4, reps: 16, muscleGroup: 'Glutes', cal: 60 },
        { name: 'Bulgarian Split Squats', sets: 3, reps: 10, muscleGroup: 'Quads / Glutes', cal: 70 },
        { name: 'Jump Squats', sets: 3, reps: 12, muscleGroup: 'Quads / Cardio', cal: 85 },
        { name: 'Step-ups', sets: 3, reps: 14, muscleGroup: 'Quads / Glutes', cal: 65 },
        { name: 'Calf Raises', sets: 4, reps: 20, muscleGroup: 'Calves', cal: 35 },
        { name: 'Wall Sit', sets: 3, reps: 60, muscleGroup: 'Quads', cal: 40 }
    ],
    Core: [
        { name: 'Plank Hold', sets: 3, reps: 60, muscleGroup: 'Core', cal: 35 },
        { name: 'Mountain Climbers', sets: 3, reps: 20, muscleGroup: 'Core / Cardio', cal: 50 },
        { name: 'Bicycle Crunches', sets: 3, reps: 20, muscleGroup: 'Obliques', cal: 40 },
        { name: 'Leg Raises', sets: 3, reps: 15, muscleGroup: 'Lower Abs', cal: 40 },
        { name: 'Russian Twists', sets: 3, reps: 20, muscleGroup: 'Obliques', cal: 40 },
        { name: 'Dead Bug', sets: 3, reps: 12, muscleGroup: 'Core', cal: 30 }
    ],
    Conditioning: [
        { name: 'Burpees', sets: 5, reps: 12, muscleGroup: 'Full Body', cal: 90 },
        { name: 'Mountain Climbers', sets: 4, reps: 24, muscleGroup: 'Full Body', cal: 70 },
        { name: 'Jump Squats', sets: 4, reps: 15, muscleGroup: 'Legs / Cardio', cal: 80 },
        { name: 'High Knees', sets: 4, reps: 30, muscleGroup: 'Cardio', cal: 75 },
        { name: 'Plank Jacks', sets: 3, reps: 20, muscleGroup: 'Core / Cardio', cal: 55 },
        { name: 'Tuck Jumps', sets: 3, reps: 10, muscleGroup: 'Legs / Cardio', cal: 65 },
        { name: 'Jump Rope', sets: 1, reps: 1, muscleGroup: 'Cardio', cal: 180 },
        { name: 'Shadow Boxing', sets: 1, reps: 1, muscleGroup: 'Full Body / Cardio', cal: 140 }
    ]
};

// ===== EXPERIENCE-BASED VOLUME CONFIG =====
const EXPERIENCE_CONFIG = {
    beginner: { minSets: 2, maxSets: 3, minReps: 8, maxReps: 12, exerciseCount: 5 },
    intermediate: { minSets: 3, maxSets: 4, minReps: 6, maxReps: 12, exerciseCount: 6 },
    advanced: { minSets: 4, maxSets: 5, minReps: 6, maxReps: 15, exerciseCount: 7 }
};

// ===== SPLIT TEMPLATES =====
// Keys: goal → frequency → ordered array of day focus labels
const SPLIT_TEMPLATES = {
    muscle_gain: {
        3: ['FullBody', 'REST', 'FullBody', 'REST', 'FullBody', 'REST', 'REST'],
        4: ['Upper', 'Lower', 'REST', 'Upper', 'Lower', 'REST', 'REST'],
        5: ['Push', 'Pull', 'Legs', 'REST', 'Upper', 'Lower', 'REST'],
        6: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs', 'REST']
    },
    fat_loss: {
        3: ['FullBody+Cardio', 'REST', 'FullBody+Cardio', 'REST', 'FullBody+Cardio', 'REST', 'REST'],
        4: ['Upper', 'HIIT', 'Lower', 'HIIT', 'REST', 'REST', 'REST'],
        5: ['Push', 'HIIT', 'Legs', 'Pull', 'HIIT', 'REST', 'REST'],
        6: ['Push', 'HIIT', 'Legs', 'Pull', 'Conditioning', 'Legs', 'REST']
    },
    maintenance: {
        3: ['Upper', 'REST', 'Lower', 'REST', 'FullBody', 'REST', 'REST'],
        4: ['Upper', 'Lower', 'REST', 'Upper', 'Lower', 'REST', 'REST'],
        5: ['Upper', 'Lower', 'REST', 'Push', 'Pull', 'REST', 'REST'],
        6: ['Push', 'Pull', 'Legs', 'Upper', 'Lower', 'Core', 'REST']
    }
};

// ===== FOCUS LABEL → DISPLAY NAME =====
const FOCUS_DISPLAY = {
    'Push': 'Push (Chest / Shoulders / Triceps)',
    'Pull': 'Pull (Back / Biceps)',
    'Legs': 'Legs (Quads / Hamstrings / Glutes)',
    'Upper': 'Upper Body',
    'Lower': 'Lower Body',
    'FullBody': 'Full Body',
    'FullBody+Cardio': 'Full Body + Cardio Finisher',
    'HIIT': 'HIIT Conditioning',
    'Conditioning': 'Metabolic Conditioning',
    'Core': 'Core & Stability',
    'REST': 'Rest / Recovery'
};

// ===== DETERMINISTIC EXERCISE SELECTOR =====
function selectExercises(db, focusKey, experience) {
    const cfg = EXPERIENCE_CONFIG[experience] || EXPERIENCE_CONFIG.beginner;
    const count = cfg.exerciseCount;

    // Map focus keys to DB categories
    const focusToCats = {
        'Push': ['Push'],
        'Pull': ['Pull'],
        'Legs': ['Legs'],
        'Upper': ['Push', 'Pull'],
        'Lower': ['Legs', 'Core'],
        'FullBody': ['Push', 'Pull', 'Legs'],
        'FullBody+Cardio': ['Push', 'Pull', 'Legs', 'Conditioning'],
        'HIIT': ['Conditioning'],
        'Conditioning': ['Conditioning'],
        'Core': ['Core']
    };
    const cats = focusToCats[focusKey] || ['Push', 'Pull', 'Legs'];

    // Build deterministic exercise list — round-robin from categories
    let pool = [];
    const maxPerCat = Math.ceil(count / cats.length);
    cats.forEach(cat => {
        const available = db[cat] || [];
        pool = pool.concat(available.slice(0, maxPerCat));
    });

    // Trim to desired count and adjust sets/reps for experience
    return pool.slice(0, count).map(ex => ({
        name: ex.name,
        sets: Math.min(cfg.maxSets, Math.max(cfg.minSets, ex.sets)),
        reps: Math.min(cfg.maxReps, Math.max(cfg.minReps, ex.reps)),
        muscleGroup: ex.muscleGroup,
        cal: ex.cal
    }));
}

// ===== WEEKLY WORKOUT PLAN GENERATOR (DETERMINISTIC) =====
function generateWeeklyWorkoutPlan(formData) {
    const mode = formData.workoutMode || 'gym';
    const db = mode === 'gym' ? GYM_DB : BW_DB;
    const freq = Math.max(3, Math.min(6, formData.workoutFreq || 5));
    const exp = formData.experience || 'beginner';
    const goal = (formData.goal === 'general_fitness') ? 'maintenance' : (formData.goal || 'maintenance');
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    // Get split template
    const template = (SPLIT_TEMPLATES[goal] && SPLIT_TEMPLATES[goal][freq])
        ? SPLIT_TEMPLATES[goal][freq]
        : SPLIT_TEMPLATES.maintenance[freq] || SPLIT_TEMPLATES.maintenance[4];

    // Build weekly plan
    const weeklyWorkout = days.map((day, i) => {
        const focus = template[i];

        // Rest day
        if (focus === 'REST') {
            return {
                day,
                focus: 'Rest / Recovery',
                exercises: []
            };
        }

        // Training day
        const exercises = selectExercises(db, focus, exp);

        // Add progressive overload metadata
        const exercisesWithOverload = exercises.map(ex => ({
            ...ex,
            w2_sets: ex.sets + 1,
            w2_reps: ex.reps,
            w3_sets: ex.sets + 1,
            w3_reps: ex.reps + 2,
            w4_sets: Math.max(2, ex.sets - 1),
            w4_reps: Math.round(ex.reps * 0.8)
        }));

        return {
            day,
            focus: FOCUS_DISPLAY[focus] || focus,
            exercises: exercisesWithOverload
        };
    });

    const expCap = exp.charAt(0).toUpperCase() + exp.slice(1);
    const goalDisplay = goal.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase());
    const modeDisplay = mode === 'gym' ? 'Gym' : 'Home / Bodyweight';

    return {
        type: `${goalDisplay} — ${expCap} (${modeDisplay})`,
        weeklyWorkout
    };
}

// ===== MEAL DATABASES =====
const MEAL_DB = {
    veg: {
        breakfast: ['Oats + Banana + Almonds', 'Moong Dal Chilla + Curd', 'Poha + Sprouts', 'Ragi Dosa + Chutney', 'Paneer Paratha + Curd', 'Upma + Peanuts', 'Smoothie Bowl (Mango + Oats)'],
        lunch: ['Rajma Rice + Salad', 'Chole + Roti + Raita', 'Paneer Tikka + Brown Rice', 'Dal Tadka + Jeera Rice + Sabzi', 'Tofu Stir-fry + Quinoa', 'Kadhi Pakora + Rice', 'Vegetable Biryani + Raita'],
        snack: ['Roasted Chana + Greek Yogurt', 'Protein Shake + Peanut Butter Toast', 'Sprouts Chaat', 'Paneer Tikka Bites', 'Trail Mix + Soy Milk', 'Hummus + Veggie Sticks', 'Banana + Almond Butter'],
        dinner: ['Palak Paneer + Roti', 'Tofu Curry + Quinoa', 'Mixed Dal + Roti + Salad', 'Soya Chunks Curry + Rice', 'Mushroom + Paneer Bhurji + Roti', 'Vegetable Khichdi + Curd', 'Stuffed Capsicum + Dal']
    },
    egg: {
        breakfast: ['Egg Omelette (3) + Toast', 'Boiled Eggs + Oats', 'Egg Bhurji + Paratha', 'French Toast (Eggs) + Fruit', 'Egg White Wrap + Veggies', 'Scrambled Eggs + Avocado Toast', 'Egg Dosa + Chutney'],
        lunch: ['Egg Curry + Brown Rice + Salad', 'Rajma Rice + Boiled Eggs', 'Paneer + Egg Fried Rice', 'Chole + Roti + Egg Side', 'Egg Biryani + Raita', 'Dal + Rice + Egg Fry', 'Tofu + Egg Stir-fry + Quinoa'],
        snack: ['Hard Boiled Eggs (2) + Nuts', 'Protein Shake + PB Toast', 'Egg Muffin + Fruit', 'Sprouts + Egg Salad', 'Greek Yogurt + Seeds', 'Egg Sandwich + Juice', 'Trail Mix + Banana'],
        dinner: ['Egg Masala + Roti + Salad', 'Paneer + Egg White Curry', 'Vegetable Omelette + Dal', 'Egg Fried Rice + Soup', 'Stuffed Egg Paratha + Curd', 'Palak Egg Curry + Rice', 'Mushroom + Egg Bhurji + Roti']
    },
    nonveg: {
        breakfast: ['Egg Omelette (3) + Toast', 'Chicken Sandwich + Juice', 'Egg Bhurji + Paratha', 'Protein Pancakes + Fruit', 'Boiled Eggs + Oats', 'Scrambled Eggs + Smoked Chicken', 'Egg White Wrap + Veggies'],
        lunch: ['Grilled Chicken + Brown Rice + Salad', 'Fish Curry + Rice', 'Chicken Biryani + Raita', 'Chicken Breast + Quinoa + Veggies', 'Mutton Curry + Roti', 'Tandoori Chicken + Dal Rice', 'Chicken Stir-fry + Noodles'],
        snack: ['Chicken Tikka (4pc)', 'Boiled Eggs (2) + Almonds', 'Protein Shake + PB', 'Grilled Fish Snack', 'Chicken Sandwich', 'Egg Muffin + Fruit', 'Tuna Salad Wrap'],
        dinner: ['Grilled Fish + Veggies + Rice', 'Chicken Curry + Roti + Salad', 'Egg Masala + Brown Rice', 'Chicken Soup + Bread', 'Fish Tikka + Quinoa', 'Chicken Keema + Roti', 'Tandoori Fish + Salad + Dal']
    }
};


// ===== WEEKLY DIET PLAN GENERATOR =====
function generateWeeklyDietPlan(formData, tdee) {
    const bmi = calculateBMI(formData.weight, formData.height);
    const estBF = bmi > 30 ? 32 : bmi > 25 ? 26 : bmi > 22 ? 20 : 16;
    const diet = formData.dietType || 'nonveg';
    const goal = formData.goal || 'general_fitness';
    const meals = MEAL_DB[diet] || MEAL_DB.nonveg;
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    // Dynamic calorie adjustment based on body fat + goal aggressiveness
    let cal, p, c, f;
    if (goal === 'fat_loss') {
        const deficit = estBF > 28 ? 600 : 400;
        cal = Math.round(tdee - deficit);
        p = Math.round(formData.weight * 2.2);
        f = Math.round(formData.weight * 0.8);
        c = Math.max(50, Math.round((cal - p * 4 - f * 9) / 4));
    } else if (goal === 'muscle_gain') {
        const surplus = estBF < 18 ? 350 : 200;
        cal = Math.round(tdee + surplus);
        p = Math.round(formData.weight * 2.0);
        f = Math.round(formData.weight * 1.0);
        c = Math.round((cal - p * 4 - f * 9) / 4);
    } else {
        cal = Math.round(tdee);
        p = Math.round(formData.weight * 1.6);
        f = Math.round(formData.weight * 0.9);
        c = Math.round((cal - p * 4 - f * 9) / 4);
    }

    const bCal = Math.round(cal * 0.25), lCal = Math.round(cal * 0.35);
    const sCal = Math.round(cal * 0.10), dCal = Math.round(cal * 0.30);

    const weeklyDiet = days.map((day, i) => ({
        day,
        meals: [
            { time: 'Breakfast', desc: meals.breakfast[i % meals.breakfast.length], cal: bCal },
            { time: 'Lunch', desc: meals.lunch[i % meals.lunch.length], cal: lCal },
            { time: 'Snack', desc: meals.snack[i % meals.snack.length], cal: sCal },
            { time: 'Dinner', desc: meals.dinner[i % meals.dinner.length], cal: dCal }
        ]
    }));

    return { dailyCal: cal, protein: p, carbs: c, fat: f, weeklyDiet };
}

function generateNutritionPlan(formData, bmr, tdee) {
    return generateWeeklyDietPlan(formData, tdee);
}

function generatePredictions(formData) {
    const bmi = calculateBMI(formData.weight, formData.height);
    const calPerSession = predictCaloriesBurned(formData, bmi);
    const weeklyChange = formData.goal === 'fat_loss' ? -0.5 : formData.goal === 'muscle_gain' ? 0.3 : 0.1;
    return {
        weightChange: `${weeklyChange > 0 ? '+' : ''}${weeklyChange} kg/week`,
        calBurn: `${(calPerSession * formData.workoutFreq).toLocaleString()} kcal/week`,
        fitnessScore: `${Math.min(100, 50 + formData.workoutFreq * 10)}/100`
    };
}

function generateFeedback(formData) {
    return {
        difficulty: formData.experience === 'beginner' ? 'Beginner-friendly progression.' : 'Advanced intensity scaling.',
        hydration: `Recommended intake: ${(formData.weight * 0.035).toFixed(1)}L/day.`,
        improvement: 'Focus on sleep quality (7-9h) for optimal recovery.'
    };
}

function populateResults(workout, nutrition, predictions, feedback) {
    // Weekly Workout
    const wType = workout.type || (workout.weeklyWorkout ? 'Weekly Split' : workout.type);
    document.getElementById('workoutType').textContent = wType;

    const ww = workout.weeklyWorkout || [];
    const wpills = document.getElementById('workoutDayPills');
    const wcontent = document.getElementById('weeklyWorkoutContent');
    wpills.innerHTML = '';
    wcontent.innerHTML = '';
    let totalWeeklyCal = 0;

    ww.forEach((dayData, i) => {
        // Day pill
        const pill = document.createElement('button');
        pill.className = 'day-pill' + (i === 0 ? ' active' : '');
        pill.textContent = dayData.day.slice(0, 3);
        pill.onclick = () => {
            wpills.querySelectorAll('.day-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            wcontent.querySelectorAll('.day-panel').forEach(p => p.classList.remove('active'));
            document.getElementById('wday-' + i).classList.add('active');
        };
        wpills.appendChild(pill);

        // Day panel
        const panel = document.createElement('div');
        panel.className = 'day-panel' + (i === 0 ? ' active' : '');
        panel.id = 'wday-' + i;
        let dayCal = 0;

        if (dayData.exercises.length === 0) {
            panel.innerHTML = `<div class="rest-day"><span class="material-symbols-outlined">self_improvement</span><p><strong>${dayData.focus}</strong></p><p>Rest, recover, stretch. Light walking recommended.</p></div>`;
        } else {
            let html = `<h4 class="day-focus">${dayData.focus}</h4>`;
            html += '<div class="exercises-table"><table><thead><tr><th>Exercise</th><th>Sets</th><th>Reps</th><th>Cal</th></tr></thead><tbody>';
            dayData.exercises.forEach(ex => {
                dayCal += ex.cal;
                html += `<tr><td>${ex.name}</td><td>${ex.sets}</td><td>${ex.reps}</td><td>${ex.cal}</td></tr>`;
            });
            html += '</tbody></table></div>';
            if (dayData.exercises[0]?.w2_sets) {
                html += '<div class="overload-note"><strong>Progressive Overload:</strong> Wk2: +1 set | Wk3: +1 set, +2 reps | Wk4: Deload (−1 set, −20% reps)</div>';
            }
            panel.innerHTML = html;
        }
        totalWeeklyCal += dayCal;
        wcontent.appendChild(panel);
    });

    document.getElementById('totalCalBurned').textContent = totalWeeklyCal + ' kcal';

    // Weekly Diet
    const wd = nutrition.weeklyDiet || [];
    document.getElementById('dailyCal').textContent = nutrition.dailyCal;
    document.getElementById('dailyProtein').textContent = nutrition.protein;
    document.getElementById('dailyCarbs').textContent = nutrition.carbs;
    document.getElementById('dailyFat').textContent = nutrition.fat;

    const dpills = document.getElementById('dietDayPills');
    const dcontent = document.getElementById('weeklyDietContent');
    dpills.innerHTML = '';
    dcontent.innerHTML = '';

    wd.forEach((dayData, i) => {
        const pill = document.createElement('button');
        pill.className = 'day-pill' + (i === 0 ? ' active' : '');
        pill.textContent = dayData.day.slice(0, 3);
        pill.onclick = () => {
            dpills.querySelectorAll('.day-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            dcontent.querySelectorAll('.day-panel').forEach(p => p.classList.remove('active'));
            document.getElementById('dday-' + i).classList.add('active');
        };
        dpills.appendChild(pill);

        const panel = document.createElement('div');
        panel.className = 'day-panel' + (i === 0 ? ' active' : '');
        panel.id = 'dday-' + i;
        let html = `<h4 class="day-focus">${dayData.day}</h4><div class="meals-list">`;
        dayData.meals.forEach(m => {
            html += `<div class="meal-item"><span class="meal-time">${m.time}</span><span class="meal-desc">${m.desc}</span><span class="meal-cal">${m.cal} kcal</span></div>`;
        });
        html += '</div>';
        panel.innerHTML = html;
        dcontent.appendChild(panel);
    });

    // Predictions & Feedback
    document.getElementById('predWeightChange').textContent = predictions.weightChange;
    document.getElementById('predCalBurn').textContent = predictions.calBurn;
    document.getElementById('predFitnessScore').textContent = predictions.fitnessScore;
    document.getElementById('fbDifficulty').textContent = feedback.difficulty;
    document.getElementById('fbHydration').textContent = feedback.hydration;
    document.getElementById('fbImprovement').textContent = feedback.improvement;

    // Store for PDF and account persistence
    window.weeklyPlan = { workout, nutrition, predictions, feedback };
}

function buildPlanSummary(profile, predictions) {
    const goal = (profile.goal || 'fitness').replace(/_/g, ' ');
    return `Goal: ${goal}. BMI: ${profile.bmi}. Estimated change: ${predictions.weightChange}. Fitness score: ${predictions.fitnessScore}.`;
}

function buildPlanPayload(profile, workout, nutrition, predictions, feedback) {
    const goalLabel = (profile.goal || 'fitness').replace(/_/g, ' ');
    const createdLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    return {
        title: `${goalLabel.charAt(0).toUpperCase() + goalLabel.slice(1)} plan - ${createdLabel}`,
        fitnessProfile: profile,
        workoutPlan: workout,
        nutritionPlan: nutrition,
        generatedReport: {
            summary: buildPlanSummary(profile, predictions),
            predictions,
            feedback,
            generatedAt: new Date().toISOString()
        }
    };
}

function updateCoachPlanStatus() {
    const planStatus = document.getElementById('coachPlanStatus');
    if (!planStatus) return;

    if (window.currentPlanRecord) {
        planStatus.textContent = `Linked to ${window.currentPlanRecord.title}`;
        planStatus.classList.add('on-track');
    } else {
        planStatus.textContent = 'Plan pending';
        planStatus.classList.remove('on-track');
    }
}

function applySavedPlanRecord(plan, options = {}) {
    if (!plan) return;

    const profile = {
        ...plan.fitnessProfile,
        bmi: Number(plan.fitnessProfile?.bmi || 0).toFixed(1),
    };
    const predictions = plan.generatedReport?.predictions || {
        weightChange: '—',
        calBurn: '—',
        fitnessScore: '—'
    };
    const feedback = plan.generatedReport?.feedback || {
        difficulty: 'Plan loaded from your account.',
        hydration: 'Stay hydrated and monitor recovery.',
        improvement: 'Track your adherence to improve future plans.'
    };

    window.currentUserData = profile;
    window.weeklyPlan = {
        workout: plan.workoutPlan,
        nutrition: plan.nutritionPlan,
        predictions,
        feedback
    };
    window.currentPlanRecord = plan;

    populateResults(plan.workoutPlan, plan.nutritionPlan, predictions, feedback);
    updateDashboard(Number(plan.fitnessProfile?.bmi || 0), profile, plan.workoutPlan, plan.nutritionPlan);
    document.getElementById('downloadPlanBtn').classList.add('visible');
    updateCoachPlanStatus();

    if (options.navigateToPage) {
        navigateTo(options.navigateToPage);
    }
}

function renderSavedPlans() {
    const container = document.getElementById('savedPlansList');
    if (!container) return;

    if (!window.savedPlans.length) {
        container.innerHTML = '<div class="empty-state-card">No saved plans yet. Generate your first plan from Fitness Analysis.</div>';
        return;
    }

    container.innerHTML = '';
    window.savedPlans.forEach((plan) => {
        const card = document.createElement('article');
        card.className = 'saved-plan-card';

        const goalLabel = (plan.fitnessProfile?.goal || 'fitness').replace(/_/g, ' ');
        const cardMeta = `
            <div class="saved-plan-meta">
                <span>${formatDisplayDate(plan.createdAt)}</span>
                <span>${goalLabel}</span>
            </div>
            <div class="saved-plan-title">${plan.title}</div>
            <div class="saved-plan-stats">
                <span class="saved-plan-stat"><span class="material-symbols-outlined">monitor_weight</span>BMI ${Number(plan.fitnessProfile?.bmi || 0).toFixed(1)}</span>
                <span class="saved-plan-stat"><span class="material-symbols-outlined">restaurant</span>${plan.nutritionPlan?.dailyCal || 0} kcal/day</span>
                <span class="saved-plan-stat"><span class="material-symbols-outlined">fitness_center</span>${plan.fitnessProfile?.workoutFreq || 0} days/week</span>
            </div>
        `;

        card.innerHTML = `${cardMeta}<div class="saved-plan-actions"></div>`;
        const actions = card.querySelector('.saved-plan-actions');

        const openButton = document.createElement('button');
        openButton.type = 'button';
        openButton.className = 'btn btn-primary';
        openButton.innerHTML = '<span class="material-symbols-outlined">open_in_new</span>Open Plan';
        openButton.onclick = () => applySavedPlanRecord(plan, { navigateToPage: 'results' });

        const dashboardButton = document.createElement('button');
        dashboardButton.type = 'button';
        dashboardButton.className = 'btn btn-secondary';
        dashboardButton.innerHTML = '<span class="material-symbols-outlined">dashboard</span>Use On Dashboard';
        dashboardButton.onclick = () => {
            applySavedPlanRecord(plan);
            navigateTo('dashboard');
        };

        actions.appendChild(openButton);
        actions.appendChild(dashboardButton);
        container.appendChild(card);
    });
}

async function loadSavedPlans() {
    try {
        const res = await authRequest('/api/plans?limit=8');
        const data = await res.json();
        window.savedPlans = data.plans || [];
        renderSavedPlans();

        if (window.savedPlans.length && !window.currentPlanRecord) {
            applySavedPlanRecord(window.savedPlans[0]);
        }
    } catch (error) {
        console.error('[FitCoachAI] Failed to load saved plans:', error);
    }
}

async function persistPlanToAccount(planPayload) {
    const res = await authRequest('/api/plans', {
        method: 'POST',
        body: JSON.stringify(planPayload)
    });
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || 'Could not save the plan to your account.');
    }

    window.currentPlanRecord = data.plan;
    window.savedPlans = [data.plan, ...window.savedPlans.filter((plan) => plan._id !== data.plan._id)];
    renderSavedPlans();
    updateCoachPlanStatus();
    return data.plan;
}

// ===== FORM SUBMISSION =====
document.getElementById('fitnessForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = {
        age: parseInt(document.getElementById('age').value),
        gender: document.getElementById('gender').value,
        height: parseFloat(document.getElementById('height').value),
        weight: parseFloat(document.getElementById('currentWeight').value),
        currentWeight: parseFloat(document.getElementById('currentWeight').value),
        goalWeight: parseFloat(document.getElementById('goalWeight').value),
        workoutFreq: parseInt(document.getElementById('workoutFreq').value),
        experience: document.getElementById('experience').value,
        activityLevel: document.getElementById('activityLevel').value,
        workoutMode: document.getElementById('workoutMode').value,
        dietType: document.getElementById('dietType').value,
        restingBPM: parseInt(document.getElementById('restingBPM').value),
        avgBPM: parseInt(document.getElementById('avgBPM').value),
        maxBPM: parseInt(document.getElementById('maxBPM').value),
        goal: document.querySelector('input[name="fitnessGoal"]:checked')?.value
    };

    await showLoading();
    const bmi = calculateBMI(formData.weight, formData.height);
    const bmr = calculateBMR(formData.weight, formData.height, formData.age, formData.gender);
    const tdee = calculateTDEE(bmr, formData.activityLevel);

    const workout = generateWeeklyWorkoutPlan(formData);
    const nutrition = generateNutritionPlan(formData, bmr, tdee);
    const predictions = generatePredictions(formData);
    const feedback = generateFeedback(formData);

    window.currentUserData = { ...formData, bmi: Number(bmi.toFixed(1)), category: getBMICategory(bmi) };

    populateResults(workout, nutrition, predictions, feedback);
    updateDashboard(bmi, formData, workout, nutrition);

    try {
        const savedPlan = await persistPlanToAccount(
            buildPlanPayload(window.currentUserData, workout, nutrition, predictions, feedback)
        );
        window.currentPlanRecord = savedPlan;
    } catch (error) {
        console.error('[FitCoachAI] Plan persistence failed:', error);
    }

    document.getElementById('downloadPlanBtn').classList.add('visible');
    navigateTo('results');

    // Reset and init chat fresh for new user
    chatHistory = [];
    document.getElementById('chatMessages').innerHTML = '';
    initChat();
});


// ===== DASHBOARD & CHARTS =====
let weightChartInstance = null, caloriesChartInstance = null, workoutChartInstance = null;

function updateDashboard(bmi, formData, workout, nutrition) {
    document.getElementById('dashBMI').textContent = bmi.toFixed(1);
    document.getElementById('dashBMITag').textContent = getBMICategory(bmi);
    const totalWeeklyCal = (workout.weeklyWorkout || []).reduce((total, day) => total + (day.exercises || []).reduce((s, e) => s + (e.cal || 0), 0), 0);
    document.getElementById('dashCalories').textContent = totalWeeklyCal;
    document.getElementById('dashFrequency').textContent = formData.workoutFreq;
    document.getElementById('dashLevel').textContent = formData.experience.charAt(0).toUpperCase() + formData.experience.slice(1);
    document.getElementById('dashLevelTag').textContent = formData.experience === 'beginner' ? 'Building Foundation' : 'Advanced Plan';
    renderCharts(formData, workout, nutrition);
}

function renderCharts(formData, workout, nutrition) {
    const ctxW = document.getElementById('weightChart').getContext('2d');
    const savedWeightLogs = (window.progressLogs || [])
        .filter((log) => Number.isFinite(log?.bodyMetrics?.weight))
        .slice()
        .sort((a, b) => new Date(a.logDate) - new Date(b.logDate))
        .slice(-6);

    const labels = savedWeightLogs.length >= 2
        ? savedWeightLogs.map((log) => formatDisplayDate(log.logDate, { month: 'short', day: 'numeric' }))
        : ['Now', 'Month 1', 'Month 2', 'Month 3', 'Month 4', 'Goal'];
    const weightData = savedWeightLogs.length >= 2
        ? savedWeightLogs.map((log) => log.bodyMetrics.weight)
        : [formData.weight, formData.weight - 1, formData.weight - 2, formData.weight - 2.5, formData.weight - 3.2, formData.goalWeight];

    if (weightChartInstance) weightChartInstance.destroy();
    weightChartInstance = new Chart(ctxW, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Weight Progress',
                data: weightData,
                borderColor: '#1a73e8',
                fill: true,
                backgroundColor: 'rgba(26,115,232,0.1)'
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    const ctxCalories = document.getElementById('caloriesChart').getContext('2d');
    if (caloriesChartInstance) caloriesChartInstance.destroy();
    caloriesChartInstance = new Chart(ctxCalories, {
        type: 'doughnut',
        data: {
            labels: ['Protein Calories', 'Carb Calories', 'Fat Calories'],
            datasets: [{
                data: [
                    (nutrition.protein || 0) * 4,
                    (nutrition.carbs || 0) * 4,
                    (nutrition.fat || 0) * 9
                ],
                backgroundColor: ['#1a73e8', '#00c853', '#ff6d00'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });

    const ctxWorkout = document.getElementById('workoutChart').getContext('2d');
    const recentProgressLogs = (window.progressLogs || [])
        .slice()
        .sort((a, b) => new Date(a.logDate) - new Date(b.logDate))
        .slice(-7);
    const workoutLabels = recentProgressLogs.length
        ? recentProgressLogs.map((log) => formatDisplayDate(log.logDate, { month: 'short', day: 'numeric' }))
        : (workout.weeklyWorkout || []).map((day) => day.day);
    const workoutData = recentProgressLogs.length
        ? recentProgressLogs.map((log) => log.completedTasks?.length || 0)
        : (workout.weeklyWorkout || []).map((day) => (day.exercises || []).length);

    if (workoutChartInstance) workoutChartInstance.destroy();
    workoutChartInstance = new Chart(ctxWorkout, {
        type: 'bar',
        data: {
            labels: workoutLabels,
            datasets: [{
                label: recentProgressLogs.length ? 'Completed checklist items' : 'Planned exercises',
                data: workoutData,
                backgroundColor: 'rgba(0, 200, 83, 0.75)',
                borderRadius: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}


// ===== AI CHAT COACH =====
let chatHistory = [];

// ── Helper ──────────────────────────────────────────────
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ── Core API callers ──────────────────────────────────────────────
async function callAI(message) {
    const res = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
    });
    const data = await res.json();
    if (!res.ok) return { error: { message: data.detail || `Server error (${res.status})` } };
    return { choices: [{ message: { content: data.response } }] };
}

async function syncPlanToAICoach() {
    if (!window.currentUserData || !window.weeklyPlan) {
        addMessage('ai', "⚠️ Please generate a fitness plan first!");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    // Simplified PDF for RAG context (just textual summary)
    const data = window.currentUserData;
    const workout = window.weeklyPlan.workout;
    const nutrition = window.weeklyPlan.nutrition;

    let content = `User Fitness Profile: Goal: ${data.goal}, BMI: ${data.bmi}, Exp: ${data.experience}\n`;
    content += `Weekly Workout: ${workout.type}\n`;
    workout.weeklyWorkout.forEach(d => {
        content += `\nDay: ${d.day} - ${d.focus}\n`;
        d.exercises.forEach(ex => content += `- ${ex.name}: ${ex.sets}x${ex.reps} (${ex.cal} cal)\n`);
    });
    content += `\nWeekly Nutrition: ${nutrition.dailyCal} kcal, P: ${nutrition.protein}g, C: ${nutrition.carbs}g, F: ${nutrition.fat}g\n`;

    // Write content to a hidden page or just doc.text
    doc.text(content, 10, 10, { maxWidth: 180 });
    const pdfBlob = doc.output('blob');
    const formData = new FormData();
    const fileName = `plan_${Date.now()}.pdf`;
    formData.append('file', pdfBlob, fileName);

    addMessage('ai', "🔄 Syncing your plan with the AI coach...");

    try {
        const res = await fetch('http://localhost:8000/ingest', {
            method: 'POST',
            body: formData
        });
        const result = await res.json();
        if (res.ok) {
            addMessage('ai', "✅ Plan synced! I now have your full details in context. Ask me anything about your routine.");
        } else {
            addMessage('ai', `⚠️ Sync failed: ${result.detail}`);
        }
    } catch (e) {
        addMessage('ai', "⚠️ Could not connect to the RAG backend. Make sure it's running on port 8000.");
    }
}

// ── Init greeting message ────────────────────────────────
function initChat() {
    if (!window.currentUserData) return;
    const u = window.currentUserData;
    const greeting = `Hi! I'm your FitCoach AI. Based on your goal of ${u.goal.replace('_', ' ')} and BMI of ${u.bmi}, I've prepared your plan. How can I help you today?`;
    addMessage('ai', greeting);

    // Seed history with user profile context
    chatHistory = [
        {
            role: 'system',
            content: `You are FitCoachAI, an expert personal trainer. Be concise (3-5 sentences). User profile — Goal: ${u.goal}, BMI: ${u.bmi} (${u.category}), Experience: ${u.experience}, Workout frequency: ${u.workoutFreq} days/week, Activity: ${u.activityLevel}. Only answer fitness, nutrition, and recovery questions.`
        },
        {
            role: 'assistant',
            content: greeting
        }
    ];
}

// ── Render a chat bubble ─────────────────────────────────
function addMessage(sender, text) {
    const div = document.createElement('div');
    div.className = `message ${sender}`;
    div.textContent = text;
    const container = document.getElementById('chatMessages');
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

// ── Send message handler ─────────────────────────────────
async function handleSendMessage() {
    // API key is handled server-side, no guard needed here

    // Guard: prevent spam while waiting
    if (window.isChatLoading) {
        addMessage('ai', "⏳ Please wait for my previous response...");
        return;
    }

    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;

    addMessage('user', msg);
    input.value = '';
    window.isChatLoading = true;

    // Typing indicator
    const typing = document.createElement('div');
    typing.className = 'message ai typing';
    typing.innerHTML = '<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';
    document.getElementById('chatMessages').appendChild(typing);
    document.getElementById('chatMessages').scrollTop = document.getElementById('chatMessages').scrollHeight;

    // Add user message to history
    chatHistory.push({ role: 'user', content: msg });

    try {
        const data = await callAI(msg);
        typing.remove();

        if (data.error) {
            addMessage('ai', `⚠️ ${data.error.message}`);
            chatHistory.pop();
            window.isChatLoading = false;
            return;
        }

        const aiResponse = data.choices[0].message.content;
        addMessage('ai', aiResponse);
        chatHistory.push({ role: 'assistant', content: aiResponse });

    } catch (e) {
        typing.remove();
        console.error("[FitCoachAI] Fetch error:", e);
        addMessage('ai', `⚠️ Network error: ${e.message}. Check your internet connection.`);
        chatHistory.pop();
    }

    window.isChatLoading = false;
}

// ── Chat UI bindings ─────────────────────────────────────
document.getElementById('chatBtn').onclick = () => document.getElementById('chatDrawer').classList.add('open');
document.getElementById('chatClose').onclick = () => document.getElementById('chatDrawer').classList.remove('open');
document.getElementById('syncPlanBtn').onclick = syncPlanToAICoach;
document.getElementById('chatSend').onclick = handleSendMessage;
document.getElementById('chatInput').onkeypress = (e) => { if (e.key === 'Enter') handleSendMessage(); };


// ===== PDF EXPORT FUNCTIONALITY =====
document.getElementById('downloadPlanBtn').onclick = async () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const data = window.currentUserData;
    const date = new Date().toLocaleDateString();

    // ── Page 1: Cover ──
    doc.setFillColor(26, 115, 232);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.text("FitCoach AI — Your Personalized Plan", 20, 25);

    doc.setTextColor(33, 33, 33);
    doc.setFontSize(14);
    doc.text(`Generated on: ${date}`, 20, 55);
    doc.text(`Target Goal: ${data.goal.replace('_', ' ').toUpperCase()}`, 20, 67);
    doc.text(`Current BMI: ${data.bmi} (${data.category})`, 20, 79);
    doc.text(`Experience Level: ${data.experience.charAt(0).toUpperCase() + data.experience.slice(1)}`, 20, 91);
    doc.text(`Workout Frequency: ${data.workoutFreq} days/week`, 20, 103);
    doc.setFontSize(11);
    doc.setTextColor(100, 100, 100);
    doc.text("This plan is optimized by ML models based on your specific body metrics.", 20, 120);

    // ── Page 2: Workout ──
    const workout = window.weeklyPlan.workout;
    workout.weeklyWorkout.forEach((dayData, dayIdx) => {
        doc.addPage();
        doc.setFillColor(26, 26, 46);
        doc.rect(0, 0, 210, 22, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(16);
        doc.text(`DAY ${dayIdx + 1}: ${dayData.day} - ${dayData.focus}`, 20, 15);

        doc.setTextColor(33, 33, 33);
        doc.setFontSize(11);
        doc.text(`Workout Mode: ${workout.type}`, 20, 32);

        if (dayData.exercises.length === 0) {
            doc.setFontSize(14);
            doc.text("Rest and Recovery Day", 20, 50);
            doc.setFontSize(11);
            doc.text("Focus on mobility, light walking, and active recovery.", 20, 60);
        } else {
            // Table header
            doc.setFillColor(230, 240, 255);
            doc.rect(15, 42, 180, 10, 'F');
            doc.setFontSize(10);
            doc.setTextColor(26, 115, 232);
            doc.text("Exercise", 20, 49);
            doc.text("Sets", 100, 49);
            doc.text("Reps", 130, 49);
            doc.text("Target Cal", 165, 49);

            let y = 58;
            dayData.exercises.forEach((ex, exIdx) => {
                if (exIdx % 2 === 0) {
                    doc.setFillColor(248, 250, 255);
                    doc.rect(15, y - 6, 180, 9, 'F');
                }
                doc.setTextColor(33, 33, 33);
                doc.text(ex.name, 20, y);
                doc.text(ex.sets.toString(), 100, y);
                doc.text(ex.reps.toString(), 130, y);
                doc.text(ex.cal.toString(), 165, y);
                y += 10;
            });

            doc.setFillColor(26, 115, 232);
            doc.rect(15, y - 4, 180, 8, 'F');
            doc.setTextColor(255, 255, 255);
            const dayTotal = dayData.exercises.reduce((s, e) => s + e.cal, 0);
            doc.text("Daily Training Calories:", 20, y + 2);
            doc.text(dayTotal.toString() + " kcal", 165, y + 2);

            y += 20;
            doc.setTextColor(100, 100, 100);
            doc.setFontSize(9);
            doc.text("Progressive Overload Guidance:", 20, y);
            doc.text(`Week 2: +1 set | Week 3: +1 set, +2 reps | Week 4: Deload (-1 set, -20% reps)`, 20, y + 6);
        }
    });

    // ── Page 3: Nutrition ──
    doc.addPage();
    doc.setFillColor(26, 26, 46);
    doc.rect(0, 0, 210, 22, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.text("WEEKLY NUTRITION PLAN", 20, 15);

    const nutrition = window.weeklyPlan.nutrition;
    const macros = [
        { label: "Daily Calories", value: nutrition.dailyCal, unit: "kcal", color: [255, 193, 7] },
        { label: "Protein", value: nutrition.protein, unit: "g", color: [26, 115, 232] },
        { label: "Carbs", value: nutrition.carbs, unit: "g", color: [52, 168, 83] },
        { label: "Fat", value: nutrition.fat, unit: "g", color: [234, 67, 53] }
    ];

    macros.forEach((m, i) => {
        const x = 15 + (i % 2) * 95;
        const yBox = 35 + Math.floor(i / 2) * 40;
        doc.setFillColor(...m.color);
        doc.rect(x, yBox, 85, 32, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(18);
        doc.text(`${m.value} ${m.unit}`, x + 8, yBox + 16);
        doc.setFontSize(10);
        doc.text(m.label, x + 8, yBox + 26);
    });

    doc.setTextColor(33, 33, 33);
    doc.setFontSize(13);
    doc.text("Sample Daily Meal Structure:", 20, 125);
    let mY = 137;
    // Just show Monday's meals as a sample or iterate all? Let's show a clear table.
    nutrition.weeklyDiet[0].meals.forEach(m => {
        doc.setFontSize(11);
        doc.setTextColor(26, 115, 232);
        doc.text(`${m.time}:`, 20, mY);
        doc.setTextColor(60, 60, 60);
        doc.text(`${m.desc} (${m.cal} kcal)`, 55, mY);
        mY += 12;
    });

    // ── Page 4: Feedback ──
    doc.addPage();
    doc.setFillColor(26, 26, 46);
    doc.rect(0, 0, 210, 22, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.text("AI COACH FEEDBACK", 20, 15);

    doc.setTextColor(33, 33, 33);
    doc.setFontSize(13);
    doc.text("Consistency is Key", 20, 40);
    doc.setFontSize(11);
    doc.text("Your plan is designed for progressive loading. Stick to the splits and prioritize", 20, 50);
    doc.text("recovery. If you feel excessive fatigue, take an extra rest day.", 20, 56);

    // ── Footer on all pages ──
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFillColor(240, 240, 240);
        doc.rect(0, 285, 210, 12, 'F');
        doc.setFontSize(9);
        doc.setTextColor(120, 120, 120);
        doc.text("Generated by FitCoach AI • Personalized with Machine Learning", 20, 292);
        doc.text(`Page ${i} of ${totalPages}`, 185, 292);
    }

    doc.save(`FitCoachAI_Plan_${date.replace(/\//g, '-')}.pdf`);
};


// ===== COACH PROGRESS TRACKER =====
const COACH_STATE_KEY = 'fitcoach_progress_state_v1';
function saveCoachState(state) { localStorage.setItem(COACH_STATE_KEY, JSON.stringify(state)); }
function getCoachState() { return JSON.parse(localStorage.getItem(COACH_STATE_KEY)) || { checklistByDate: {}, metricsByDate: {} }; }
function buildCoachStateFromLogs(logs) {
    return (logs || []).reduce((state, log) => {
        const dateStr = getLocalDateKey(log.logDate);
        state.checklistByDate[dateStr] = log.completedTasks || [];
        state.metricsByDate[dateStr] = {
            sleep: log.recovery?.sleepHours ?? '',
            water: log.recovery?.waterLiters ?? '',
            energy: log.recovery?.energyLevel ?? '',
            soreness: log.recovery?.soreness ?? '',
            weight: log.bodyMetrics?.weight ?? '',
            waist: log.bodyMetrics?.waist ?? '',
            time: formatDisplayDateTime(log.updatedAt || log.createdAt),
            adherencePercent: log.adherencePercent || 0
        };
        return state;
    }, { checklistByDate: {}, metricsByDate: {} });
}

function getCompletedTasksFromChecklist() {
    return Array.from(document.querySelectorAll('.coach-check'))
        .filter((item) => item.checked)
        .map((item) => item.dataset.task);
}

function setChecklistCompletionStyles() {
    document.querySelectorAll('.coach-check-item').forEach((item) => {
        const checkbox = item.querySelector('.coach-check');
        item.classList.toggle('completed', Boolean(checkbox?.checked));
    });
}


function hydrateProgressForm(state, today) {
    const todayChecklist = state.checklistByDate[today] || [];
    const todayMetrics = state.metricsByDate[today] || {};

    document.querySelectorAll('.coach-check').forEach((item) => {
        item.checked = todayChecklist.includes(item.dataset.task);
    });

    document.getElementById('coachWeightKg').value = todayMetrics.weight || '';
    document.getElementById('coachWaistCm').value = todayMetrics.waist || '';
    document.getElementById('coachSleepHours').value = todayMetrics.sleep || '';
    document.getElementById('coachWaterLiters').value = todayMetrics.water || '';
    document.getElementById('coachEnergyLevel').value = todayMetrics.energy || '';
    document.getElementById('coachMuscleSoreness').value = todayMetrics.soreness || '';
    setChecklistCompletionStyles();
}

function calculateCoachStreak(state) {
    let streak = 0;
    const cursor = new Date();

    while (true) {
        const key = getLocalDateKey(cursor);
        if (!(state.checklistByDate[key] || []).length) {
            break;
        }
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
    }

    return streak;
}

function updateCoachUI(state, today) {
    const completed = state.checklistByDate[today] || getCompletedTasksFromChecklist();
    document.getElementById('coachDoneCount').textContent = completed.length;
    document.getElementById('coachTotalCount').textContent = 6;
    document.getElementById('coachCompletionRate').textContent = Math.round((completed.length / 6) * 100) + '%';
    document.getElementById('coachStreak').textContent = calculateCoachStreak(state);

    const mStatus = document.getElementById('coachMetricStatus');
    const todayMetrics = state.metricsByDate[today];
    if (mStatus && todayMetrics?.time) {
        mStatus.textContent = `Check-in saved at ${todayMetrics.time}`;
        mStatus.style.color = 'var(--green-primary)';
    }

    updateCoachPlanStatus();
    renderWeeklyConsistency(state);
    updateCoachPriorities(state, today);
}

function updateCoachPriorities(state, today) {
    const list = document.getElementById('coachPriorityList');
    if (!list) return;

    const completed = state.checklistByDate[today] || [];
    const metrics = state.metricsByDate[today] || {};
    const priorities = [];

    if (Number(metrics.soreness) > 7) priorities.push("Deep recovery: prioritize stretching and foam rolling today.");
    if (Number(metrics.energy) < 4 && metrics.energy !== '') priorities.push("Low energy detected: ensure extra hydration and complex carbs.");
    if (Number(metrics.sleep) < 6 && metrics.sleep !== '') priorities.push("Sleep deficit: avoid late caffeine and prioritize recovery.");
    if (!completed.includes('workout')) priorities.push("Complete your main workout or schedule an active recovery session.");
    if (!completed.includes('protein')) priorities.push("Requirement: hit your protein target for muscle repair.");
    if (!completed.includes('hydration')) priorities.push("Hydration: aim for another 1L of water.");

    if (!priorities.length) {
        list.innerHTML = '<li>All clear. Stay consistent with your saved plan.</li>';
    } else {
        list.innerHTML = priorities.map((priority) => `<li>${priority}</li>`).join('');
    }
}

function renderWeeklyConsistency(state = getCoachState()) {
    const container = document.getElementById('weeklyConsistency');
    if (!container) return;

    container.innerHTML = '';
    const today = new Date();

    const monthLabel = document.getElementById('coachMonthLabel');
    if (monthLabel) {
        monthLabel.textContent = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    }

    const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    weekdays.forEach((label) => {
        const header = document.createElement('div');
        header.className = 'day-chip header';
        const labelEl = document.createElement('span');
        labelEl.className = 'day-chip-label';
        labelEl.textContent = label;
        header.appendChild(labelEl);
        container.appendChild(header);
    });

    const year = today.getFullYear();
    const month = today.getMonth();
    const firstOfMonth = new Date(year, month, 1);
    const totalDays = new Date(year, month + 1, 0).getDate();
    const startOffset = firstOfMonth.getDay();

    for (let i = 0; i < startOffset; i++) {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'day-chip empty';
        emptyEl.setAttribute('aria-hidden', 'true');
        container.appendChild(emptyEl);
    }

    for (let day = 1; day <= totalDays; day++) {
        const date = new Date(year, month, day);
        const dateStr = getLocalDateKey(date);
        const completed = (state.checklistByDate[dateStr] || []).length;
        let statusClass = '';
        if (completed === 6) statusClass = 'done';
        else if (completed > 0) statusClass = 'partial';

        const dayEl = document.createElement('div');
        dayEl.className = `day-chip ${statusClass}${day === today.getDate() ? ' today' : ''}`;
        dayEl.title = `${date.toLocaleDateString()}: ${completed}/6 completed`;

        const labelEl = document.createElement('span');
        labelEl.className = 'day-chip-label';
        labelEl.textContent = String(day);

        const dotEl = document.createElement('div');
        dotEl.className = 'day-chip-dot';

        dayEl.appendChild(labelEl);
        dayEl.appendChild(dotEl);
        container.appendChild(dayEl);
    }
}

function renderProgressHistory() {
    const container = document.getElementById('progressHistoryList');
    if (!container) return;

    if (!window.progressLogs.length) {
        container.innerHTML = '<div class="empty-state-card">No progress logs saved yet.</div>';
        return;
    }

    container.innerHTML = '';
    window.progressLogs.slice(0, 6).forEach((log) => {
        const card = document.createElement('article');
        card.className = 'progress-history-card';
        card.innerHTML = `
            <div class="progress-history-meta">
                <span>${formatDisplayDate(log.logDate)}</span>
                <span>${log.plan?.title || 'No linked plan'}</span>
            </div>
            <div class="progress-history-title">${log.completedTasks?.length || 0}/6 checklist items completed</div>
            <div class="progress-history-grid">
                <div class="progress-history-item">
                    <span class="progress-history-label">Weight</span>
                    <span class="progress-history-value">${log.bodyMetrics?.weight ?? '—'} kg</span>
                </div>
                <div class="progress-history-item">
                    <span class="progress-history-label">Waist</span>
                    <span class="progress-history-value">${log.bodyMetrics?.waist ?? '—'} cm</span>
                </div>
                <div class="progress-history-item">
                    <span class="progress-history-label">Sleep</span>
                    <span class="progress-history-value">${log.recovery?.sleepHours ?? '—'} h</span>
                </div>
                <div class="progress-history-item">
                    <span class="progress-history-label">Water</span>
                    <span class="progress-history-value">${log.recovery?.waterLiters ?? '—'} L</span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

async function loadProgressLogs() {
    try {
        const res = await authRequest('/api/progress?limit=30');
        const data = await res.json();
        window.progressLogs = data.logs || [];
        const state = buildCoachStateFromLogs(window.progressLogs);
        saveCoachState(state);
        renderProgressHistory();
        return state;
    } catch (error) {
        console.error('[FitCoachAI] Failed to load progress logs:', error);
        return getCoachState();
    }
}

async function saveProgressCheckin() {
    const today = getTodayDateString();
    const completed = getCompletedTasksFromChecklist();
    const payload = {
        logDate: today,
        planId: window.currentPlanRecord?._id,
        weight: document.getElementById('coachWeightKg').value,
        waist: document.getElementById('coachWaistCm').value,
        sleepHours: document.getElementById('coachSleepHours').value,
        waterLiters: document.getElementById('coachWaterLiters').value,
        energyLevel: document.getElementById('coachEnergyLevel').value,
        soreness: document.getElementById('coachMuscleSoreness').value,
        completedTasks: completed,
        workoutCompleted: completed.includes('workout')
    };


    const saveBtn = document.getElementById('coachSaveMetrics');
    const status = document.getElementById('coachMetricStatus');
    saveBtn.disabled = true;
    status.textContent = 'Saving check-in...';
    status.style.color = 'var(--gray-600)';

    try {
        const res = await authRequest('/api/progress', {
            method: 'POST',
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.message || 'Could not save progress log.');
        }

        const nextLog = data.log;
        window.progressLogs = [
            nextLog,
            ...window.progressLogs.filter((log) => getLocalDateKey(log.logDate) !== today)
        ].sort((a, b) => new Date(b.logDate) - new Date(a.logDate));

        const state = buildCoachStateFromLogs(window.progressLogs);
        saveCoachState(state);
        hydrateProgressForm(state, today);
        renderProgressHistory();
        updateCoachUI(state, today);

        if (window.currentUserData && window.weeklyPlan) {
            renderCharts(window.currentUserData, window.weeklyPlan.workout, window.weeklyPlan.nutrition);
        }
    } catch (error) {
        status.textContent = error.message;
        status.style.color = 'var(--red)';
    } finally {
        saveBtn.disabled = false;
    }
}

function initProgressCoachTracker() {
    const checklist = Array.from(document.querySelectorAll('.coach-check'));
    if (!checklist.length) return;
    const today = getTodayDateString();
    const state = getCoachState();

    hydrateProgressForm(state, today);

    checklist.forEach((item) => {
        item.onchange = () => {
            const nextState = getCoachState();
            nextState.checklistByDate[today] = getCompletedTasksFromChecklist();
            saveCoachState(nextState);
            updateCoachUI(nextState, today);
            setChecklistCompletionStyles();
        };
    });

    document.getElementById('coachCompleteAll').onclick = () => {
        checklist.forEach((item) => { item.checked = true; });
        const nextState = getCoachState();
        nextState.checklistByDate[today] = getCompletedTasksFromChecklist();
        saveCoachState(nextState);
        updateCoachUI(nextState, today);
        setChecklistCompletionStyles();
    };

    document.getElementById('coachResetDay').onclick = () => {
        checklist.forEach((item) => { item.checked = false; });
        const nextState = getCoachState();
        nextState.checklistByDate[today] = [];
        saveCoachState(nextState);
        updateCoachUI(nextState, today);
        setChecklistCompletionStyles();
    };


    const saveBtn = document.getElementById('coachSaveMetrics');
    if (saveBtn) {
        saveBtn.onclick = saveProgressCheckin;
    }

    updateCoachUI(state, today);
    renderProgressHistory();
}

async function initializeDashboardApp() {
    const hasSession = await verifyDashboardSession();
    if (!hasSession) return;

    await loadSavedPlans();
    await loadProgressLogs();
    initProgressCoachTracker();

    if (window.currentUserData && window.weeklyPlan) {
        renderCharts(window.currentUserData, window.weeklyPlan.workout, window.weeklyPlan.nutrition);
    }

    navigateTo('home');
}

// ===== INITIAL STATE =====
initializeDashboardApp();
