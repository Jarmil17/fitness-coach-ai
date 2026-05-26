const ML_MODELS = {
    "caloriesModel": {
        "features": [
            "Age",
            "Weight (kg)",
            "Height (m)",
            "Max_BPM",
            "Avg_BPM",
            "Resting_BPM",
            "Session_Duration (hours)",
            "Workout_Frequency (days/week)",
            "Experience_enc",
            "BMI_clean",
            "Gender_enc",
            "Fat_Percentage"
        ],
        "coefficients": {
            "Age": -0.1501754695002061,
            "Weight (kg)": -1.5143724277147872,
            "Height (m)": 139.39251760741567,
            "Max_BPM": -0.30190085152443424,
            "Avg_BPM": -0.25999516889816315,
            "Resting_BPM": 0.7954074501303018,
            "Session_Duration (hours)": 1200.7972776585875,
            "Workout_Frequency (days/week)": -2.7819423901249327,
            "Experience_enc": 0.2032901148430051,
            "BMI_clean": 6.258786089984291,
            "Gender_enc": 1.481767944666494,
            "Fat_Percentage": -2.417140500779326
        },
        "intercept": -396.69899205224146,
        "featureMeans": {
            "Age": 38.828982499999995,
            "Weight (kg)": 73.84852375000001,
            "Height (m)": 1.7224875,
            "Max_BPM": 179.8761425,
            "Avg_BPM": 143.751341875,
            "Resting_BPM": 62.236391875,
            "Session_Duration (hours)": 1.259911875,
            "Workout_Frequency (days/week)": 3.4896875,
            "Experience_enc": 0.7899375,
            "BMI_clean": 24.92200279859471,
            "Gender_enc": 0.50075,
            "Fat_Percentage": 26.10340058175682
        }
    },
    "workoutClassifier": {
        "classes": [
            "Cardio",
            "HIIT",
            "Strength",
            "Yoga"
        ],
        "featureNames": [
            "Age",
            "Gender_enc",
            "Weight (kg)",
            "Height (m)",
            "BMI_clean",
            "Fat_Percentage",
            "Experience_enc",
            "Workout_Frequency (days/week)",
            "Resting_BPM",
            "Avg_BPM",
            "Max_BPM"
        ],
        "centroids": {
            "Cardio": {
                "Age": 38.83118120130687,
                "Gender_enc": 0.511183714501131,
                "Weight (kg)": 74.0888816285499,
                "Height (m)": 1.7232068358884143,
                "BMI_clean": 24.996136314598637,
                "Fat_Percentage": 26.10156520235609,
                "Experience_enc": 0.7534556421211359,
                "Workout_Frequency (days/week)": 3.4875596883639104,
                "Resting_BPM": 62.251148529781354,
                "Avg_BPM": 143.34722040713748,
                "Max_BPM": 180.00402111083187
            },
            "HIIT": {
                "Age": 38.76055175904834,
                "Gender_enc": 0.5021513540875727,
                "Weight (kg)": 73.9039762085548,
                "Height (m)": 1.7219387496836245,
                "BMI_clean": 24.968482894883262,
                "Fat_Percentage": 26.067632857301827,
                "Experience_enc": 0.7970134143254872,
                "Workout_Frequency (days/week)": 3.4738041002277904,
                "Resting_BPM": 62.41347760060744,
                "Avg_BPM": 143.89592508225766,
                "Max_BPM": 179.78859529233105
            },
            "Strength": {
                "Age": 38.83345472440946,
                "Gender_enc": 0.48892716535433073,
                "Weight (kg)": 73.23872293307087,
                "Height (m)": 1.721515748031496,
                "BMI_clean": 24.731494089204155,
                "Fat_Percentage": 26.075546134038042,
                "Experience_enc": 0.8093011811023622,
                "Workout_Frequency (days/week)": 3.4923720472440944,
                "Resting_BPM": 62.13993356299213,
                "Avg_BPM": 143.75740895669293,
                "Max_BPM": 179.73862450787402
            },
            "Yoga": {
                "Age": 38.88975287069396,
                "Gender_enc": 0.50099850224663,
                "Weight (kg)": 74.17372441337993,
                "Height (m)": 1.7233000499251123,
                "BMI_clean": 24.995793930483778,
                "Fat_Percentage": 26.168757978033966,
                "Experience_enc": 0.7995506739890165,
                "Workout_Frequency (days/week)": 3.504742885671493,
                "Resting_BPM": 62.14493509735397,
                "Avg_BPM": 144.00398652021968,
                "Max_BPM": 179.97498002995508
            }
        },
        "importances": {
            "Age": 0.12080969516079727,
            "Gender_enc": 0.019255250449632787,
            "Weight (kg)": 0.1233480557771995,
            "Height (m)": 0.05827478024684603,
            "BMI_clean": 0.12378660974816678,
            "Fat_Percentage": 0.11258721395414306,
            "Experience_enc": 0.030276182053593947,
            "Workout_Frequency (days/week)": 0.04055894022616758,
            "Resting_BPM": 0.12226357098778648,
            "Avg_BPM": 0.12482081718941647,
            "Max_BPM": 0.1240188842062501
        }
    },
    "nutritionModels": {
        "Calories": {
            "coefs": {
                "Weight (kg)": 23.729613070985646,
                "Height (m)": 108.74681121869456,
                "Age": 0.14925581280701272,
                "Gender_enc": -1.8232547421522451,
                "BMI_clean": 4.750327777458984,
                "Workout_Frequency (days/week)": -0.4224861574595748,
                "Experience_enc": 2.701177049204744,
                "Fat_Percentage": -1.2338211749240466
            },
            "intercept": -8.163981642904446,
            "r2": 0.9564499341770137
        },
        "Proteins": {
            "coefs": {
                "Weight (kg)": -0.27637820442158495,
                "Height (m)": 25.02532586166451,
                "Age": 0.08944194608228766,
                "Gender_enc": -0.10340676313504939,
                "BMI_clean": 0.8871372886153792,
                "Workout_Frequency (days/week)": 0.016364931110911703,
                "Experience_enc": 0.014169207052157653,
                "Fat_Percentage": -0.12111989280137003
            },
            "intercept": 54.764426897582226,
            "r2": 0.0028289337984847007
        },
        "Carbs": {
            "coefs": {
                "Weight (kg)": -0.7003782857281472,
                "Height (m)": 63.52261215060122,
                "Age": 0.22251867324148938,
                "Gender_enc": -0.23993474369103293,
                "BMI_clean": 2.2413468567770654,
                "Workout_Frequency (days/week)": 0.04130646259449153,
                "Experience_enc": 0.05359864408068636,
                "Fat_Percentage": -0.2974920267285475
            },
            "intercept": 135.22517603076773,
            "r2": 0.002813641680112111
        },
        "Fats": {
            "coefs": {
                "Weight (kg)": -0.18511631686429827,
                "Height (m)": 16.76702151539107,
                "Age": 0.059476640288079426,
                "Gender_enc": -0.060417121556855385,
                "BMI_clean": 0.5943484273107174,
                "Workout_Frequency (days/week)": 0.011533355782535124,
                "Experience_enc": 0.018820516801883996,
                "Fat_Percentage": -0.08156630945122968
            },
            "intercept": 36.36888386499281,
            "r2": 0.002863281126829764
        }
    },
    "exerciseDB": {
        "Cardio": {
            "Beginner": [
                {
                    "name": "Step-ups",
                    "sets": 5,
                    "reps": 16,
                    "cal": 178,
                    "muscle": "Quadriceps, Hamstrings, Glutes",
                    "benefit": "Improves balance and leg strength"
                },
                {
                    "name": "Mountain Climbers",
                    "sets": 3,
                    "reps": 15,
                    "cal": 177,
                    "muscle": "Obliques, Core",
                    "benefit": "Builds explosive power"
                },
                {
                    "name": "Russian Twists",
                    "sets": 5,
                    "reps": 22,
                    "cal": 184,
                    "muscle": "Core",
                    "benefit": "Builds shoulder width"
                },
                {
                    "name": "Resistance Band Pull-Aparts",
                    "sets": 5,
                    "reps": 16,
                    "cal": 173,
                    "muscle": "Full Body",
                    "benefit": "Targets biceps and forearms"
                },
                {
                    "name": "Deadlift",
                    "sets": 5,
                    "reps": 14,
                    "cal": 168,
                    "muscle": "Core",
                    "benefit": "Strengthens core and improves mobility"
                },
                {
                    "name": "Kettlebell Swings",
                    "sets": 5,
                    "reps": 17,
                    "cal": 170,
                    "muscle": "Chest, Triceps",
                    "benefit": "Builds calf muscles"
                },
                {
                    "name": "Seated Rows",
                    "sets": 4,
                    "reps": 18,
                    "cal": 171,
                    "muscle": "Quadriceps, Hamstrings, Glutes",
                    "benefit": "Strengthens triceps and chest"
                },
                {
                    "name": "Calf Raises",
                    "sets": 4,
                    "reps": 16,
                    "cal": 171,
                    "muscle": "Core",
                    "benefit": "Builds explosive power"
                }
            ],
            "Intermediate": [
                {
                    "name": "Dips",
                    "sets": 5,
                    "reps": 21,
                    "cal": 179,
                    "muscle": "Quadriceps, Glutes",
                    "benefit": "Builds chest strength"
                },
                {
                    "name": "Lat Pulldowns",
                    "sets": 3,
                    "reps": 23,
                    "cal": 175,
                    "muscle": "Core, Shoulders, Hips",
                    "benefit": "Builds chest strength"
                },
                {
                    "name": "Plyometric Push-ups",
                    "sets": 5,
                    "reps": 23,
                    "cal": 165,
                    "muscle": "Lower Abs",
                    "benefit": "Improves unilateral leg strength and balance"
                },
                {
                    "name": "Seated Rows",
                    "sets": 5,
                    "reps": 21,
                    "cal": 184,
                    "muscle": "Back, Core, Shoulders",
                    "benefit": "Strengthens lower abs"
                },
                {
                    "name": "Lateral Raises",
                    "sets": 4,
                    "reps": 25,
                    "cal": 184,
                    "muscle": "Shoulders",
                    "benefit": "Targets biceps and forearms"
                },
                {
                    "name": "Push-ups",
                    "sets": 4,
                    "reps": 24,
                    "cal": 179,
                    "muscle": "Upper Chest, Triceps",
                    "benefit": "Improves posture and strengthens upper back"
                },
                {
                    "name": "Calf Raises",
                    "sets": 5,
                    "reps": 23,
                    "cal": 184,
                    "muscle": "Lower Back, Glutes",
                    "benefit": "Targets upper chest"
                },
                {
                    "name": "Inverted Rows",
                    "sets": 3,
                    "reps": 15,
                    "cal": 175,
                    "muscle": "Quadriceps, Calves, Glutes",
                    "benefit": "Improves shoulder health and posture"
                }
            ],
            "Advanced": [
                {
                    "name": "Glute Bridges",
                    "sets": 4,
                    "reps": 24,
                    "cal": 176,
                    "muscle": "Chest, Triceps, Shoulders",
                    "benefit": "Improves shoulder mobility and posture"
                },
                {
                    "name": "Bear Crawls",
                    "sets": 4,
                    "reps": 15,
                    "cal": 170,
                    "muscle": "Glutes, Hamstrings, Core",
                    "benefit": "Targets obliques and improves core rotation"
                },
                {
                    "name": "Face Pulls",
                    "sets": 4,
                    "reps": 15,
                    "cal": 183,
                    "muscle": "Quadriceps, Glutes",
                    "benefit": "Builds lower body power and endurance"
                },
                {
                    "name": "Burpees",
                    "sets": 5,
                    "reps": 23,
                    "cal": 173,
                    "muscle": "Back, Hamstrings, Glutes",
                    "benefit": "Strengthens lower abs and hip flexors"
                },
                {
                    "name": "Shoulder Press",
                    "sets": 2,
                    "reps": 8,
                    "cal": 124,
                    "muscle": "Calves",
                    "benefit": "Targets biceps and forearms"
                },
                {
                    "name": "Plyometric Push-ups",
                    "sets": 5,
                    "reps": 17,
                    "cal": 171,
                    "muscle": "Chest, Triceps",
                    "benefit": "Builds lower body power"
                },
                {
                    "name": "Rows",
                    "sets": 4,
                    "reps": 23,
                    "cal": 165,
                    "muscle": "Biceps, Forearms",
                    "benefit": "Improves lower back strength"
                },
                {
                    "name": "Lunges",
                    "sets": 4,
                    "reps": 14,
                    "cal": 167,
                    "muscle": "Core, Lower Back",
                    "benefit": "Improves unilateral leg strength and balance"
                }
            ]
        },
        "HIIT": {
            "Beginner": [
                {
                    "name": "Tricep Extensions",
                    "sets": 5,
                    "reps": 15,
                    "cal": 182,
                    "muscle": "Quadriceps, Glutes",
                    "benefit": "Strengthens core and improves mobility"
                },
                {
                    "name": "Frog Jumps",
                    "sets": 2,
                    "reps": 10,
                    "cal": 65,
                    "muscle": "Core, Shoulders, Hips",
                    "benefit": "Builds shoulder width"
                },
                {
                    "name": "Russian Twists",
                    "sets": 3,
                    "reps": 21,
                    "cal": 186,
                    "muscle": "Chest, Triceps",
                    "benefit": "Combines lower body and upper body strength"
                },
                {
                    "name": "Resistance Band Pull-Aparts",
                    "sets": 4,
                    "reps": 19,
                    "cal": 177,
                    "muscle": "Core",
                    "benefit": "Builds lower body power and endurance"
                },
                {
                    "name": "Kettlebell Swings",
                    "sets": 5,
                    "reps": 17,
                    "cal": 172,
                    "muscle": "Chest, Triceps, Shoulders",
                    "benefit": "Improves lower back strength"
                },
                {
                    "name": "Dragon Flags",
                    "sets": 3,
                    "reps": 10,
                    "cal": 87,
                    "muscle": "Legs, Core",
                    "benefit": "Builds back strength"
                },
                {
                    "name": "Jumping Jacks",
                    "sets": 4,
                    "reps": 23,
                    "cal": 182,
                    "muscle": "Shoulders, Triceps",
                    "benefit": "Improves shoulder health and posture"
                },
                {
                    "name": "Mountain Climbers",
                    "sets": 5,
                    "reps": 20,
                    "cal": 173,
                    "muscle": "Rear Deltoids, Upper Back",
                    "benefit": "Targets abdominal muscles"
                }
            ],
            "Intermediate": [
                {
                    "name": "Bear Crawls",
                    "sets": 4,
                    "reps": 16,
                    "cal": 178,
                    "muscle": "Back, Core, Shoulders",
                    "benefit": "Strengthens lower abs"
                },
                {
                    "name": "Deadlifts",
                    "sets": 4,
                    "reps": 23,
                    "cal": 175,
                    "muscle": "Core, Shoulders, Legs",
                    "benefit": "Isolates and strengthens triceps"
                },
                {
                    "name": "Bench Press",
                    "sets": 4,
                    "reps": 18,
                    "cal": 175,
                    "muscle": "Shoulders",
                    "benefit": "Targets lower abs"
                },
                {
                    "name": "Box Jumps",
                    "sets": 4,
                    "reps": 16,
                    "cal": 170,
                    "muscle": "Full Body, Core, Shoulders",
                    "benefit": "Strengthens lower abs and hip flexors"
                },
                {
                    "name": "Dead Bugs",
                    "sets": 5,
                    "reps": 16,
                    "cal": 179,
                    "muscle": "Core, Shoulders, Legs",
                    "benefit": "Builds calf muscles"
                },
                {
                    "name": "Pull-ups",
                    "sets": 4,
                    "reps": 18,
                    "cal": 165,
                    "muscle": "Lower Abs, Hip Flexors",
                    "benefit": "Full body workout"
                },
                {
                    "name": "Shoulder Press",
                    "sets": 5,
                    "reps": 14,
                    "cal": 170,
                    "muscle": "Triceps, Chest",
                    "benefit": "Targets biceps and forearms"
                },
                {
                    "name": "Superman",
                    "sets": 5,
                    "reps": 22,
                    "cal": 165,
                    "muscle": "Glutes, Hamstrings, Core",
                    "benefit": "Builds unilateral leg strength"
                }
            ],
            "Advanced": [
                {
                    "name": "Mountain Climbers",
                    "sets": 4,
                    "reps": 16,
                    "cal": 175,
                    "muscle": "Biceps, Forearms",
                    "benefit": "Improves coordination and cardiovascular health"
                },
                {
                    "name": "Pull-ups",
                    "sets": 4,
                    "reps": 20,
                    "cal": 180,
                    "muscle": "Chest, Triceps",
                    "benefit": "Strengthens lower body"
                },
                {
                    "name": "Lunges",
                    "sets": 3,
                    "reps": 23,
                    "cal": 178,
                    "muscle": "Core, Shoulders, Hips",
                    "benefit": "Isolates triceps"
                },
                {
                    "name": "Turkish Get-ups",
                    "sets": 4,
                    "reps": 14,
                    "cal": 169,
                    "muscle": "Lower Chest, Triceps",
                    "benefit": "Builds unilateral leg strength and balance"
                },
                {
                    "name": "Shoulder Press",
                    "sets": 4,
                    "reps": 14,
                    "cal": 169,
                    "muscle": "Chest, Triceps",
                    "benefit": "Strengthens back and legs"
                },
                {
                    "name": "Scissors Kicks",
                    "sets": 4,
                    "reps": 16,
                    "cal": 178,
                    "muscle": "Shoulders, Upper Back",
                    "benefit": "Strengthens core and improves mobility"
                },
                {
                    "name": "Frog Jumps",
                    "sets": 4,
                    "reps": 23,
                    "cal": 168,
                    "muscle": "Lower Abs",
                    "benefit": "Improves core stability and upper body strength"
                },
                {
                    "name": "Leg Press",
                    "sets": 4,
                    "reps": 22,
                    "cal": 165,
                    "muscle": "Legs, Shoulders, Core",
                    "benefit": "Builds calf muscles"
                }
            ]
        },
        "Strength": {
            "Beginner": [
                {
                    "name": "Glute Bridges",
                    "sets": 3,
                    "reps": 24,
                    "cal": 174,
                    "muscle": "Upper Chest, Triceps",
                    "benefit": "Full body workout"
                },
                {
                    "name": "Lunges",
                    "sets": 4,
                    "reps": 25,
                    "cal": 166,
                    "muscle": "Chest, Triceps",
                    "benefit": "Improves posture and strengthens upper back"
                },
                {
                    "name": "Decline Push-ups",
                    "sets": 4,
                    "reps": 22,
                    "cal": 166,
                    "muscle": "Shoulders, Upper Back",
                    "benefit": "Targets upper chest"
                },
                {
                    "name": "Prone Cobras",
                    "sets": 4,
                    "reps": 14,
                    "cal": 180,
                    "muscle": "Triceps",
                    "benefit": "Strengthens lower body"
                },
                {
                    "name": "Dead Bugs",
                    "sets": 5,
                    "reps": 21,
                    "cal": 174,
                    "muscle": "Triceps",
                    "benefit": "Builds lower body power"
                },
                {
                    "name": "Tricep Extensions",
                    "sets": 3,
                    "reps": 17,
                    "cal": 169,
                    "muscle": "Triceps, Chest",
                    "benefit": "Improves core stability and balance"
                },
                {
                    "name": "Pull-ups",
                    "sets": 3,
                    "reps": 23,
                    "cal": 182,
                    "muscle": "Lower Back, Glutes",
                    "benefit": "Targets obliques and improves core rotation"
                },
                {
                    "name": "Squats",
                    "sets": 5,
                    "reps": 18,
                    "cal": 185,
                    "muscle": "Shoulders, Upper Back",
                    "benefit": "Improves cardiovascular fitness"
                }
            ],
            "Intermediate": [
                {
                    "name": "Step-ups",
                    "sets": 4,
                    "reps": 16,
                    "cal": 163,
                    "muscle": "Core, Lower Back",
                    "benefit": "Builds chest strength"
                },
                {
                    "name": "Plank",
                    "sets": 4,
                    "reps": 17,
                    "cal": 178,
                    "muscle": "Lower Chest, Triceps",
                    "benefit": "Targets obliques and improves core rotation"
                },
                {
                    "name": "Prone Cobras",
                    "sets": 2,
                    "reps": 11,
                    "cal": 129,
                    "muscle": "Upper Chest, Triceps",
                    "benefit": "Targets lower chest"
                },
                {
                    "name": "Lateral Raises",
                    "sets": 4,
                    "reps": 20,
                    "cal": 168,
                    "muscle": "Lower Back, Glutes",
                    "benefit": "Builds unilateral leg strength and balance"
                },
                {
                    "name": "Bicep Curls",
                    "sets": 4,
                    "reps": 17,
                    "cal": 173,
                    "muscle": "Core",
                    "benefit": "Improves core stability"
                },
                {
                    "name": "Calf Raises",
                    "sets": 3,
                    "reps": 12,
                    "cal": 82,
                    "muscle": "Core, Shoulders, Legs",
                    "benefit": "Strengthens back and legs"
                },
                {
                    "name": "Leg Press",
                    "sets": 4,
                    "reps": 15,
                    "cal": 176,
                    "muscle": "Quadriceps",
                    "benefit": "Strengthens triceps and chest"
                },
                {
                    "name": "Rows",
                    "sets": 4,
                    "reps": 20,
                    "cal": 187,
                    "muscle": "Lower Abs",
                    "benefit": "Combines lower body and upper body strength"
                }
            ],
            "Advanced": [
                {
                    "name": "Decline Push-ups",
                    "sets": 4,
                    "reps": 20,
                    "cal": 171,
                    "muscle": "Shoulders, Triceps",
                    "benefit": "Improves shoulder health and posture"
                },
                {
                    "name": "Bicep Curls",
                    "sets": 4,
                    "reps": 15,
                    "cal": 164,
                    "muscle": "Chest, Triceps",
                    "benefit": "Targets obliques and improves core rotation"
                },
                {
                    "name": "Thrusters",
                    "sets": 5,
                    "reps": 25,
                    "cal": 164,
                    "muscle": "Core",
                    "benefit": "Strengthens back and improves posture"
                },
                {
                    "name": "Plyo Squats",
                    "sets": 4,
                    "reps": 15,
                    "cal": 178,
                    "muscle": "Shoulders, Triceps",
                    "benefit": "Improves core stability"
                },
                {
                    "name": "Squats",
                    "sets": 4,
                    "reps": 17,
                    "cal": 179,
                    "muscle": "Rear Deltoids, Upper Back",
                    "benefit": "Improves core stability and balance"
                },
                {
                    "name": "Frog Jumps",
                    "sets": 5,
                    "reps": 20,
                    "cal": 171,
                    "muscle": "Quadriceps, Hamstrings, Glutes",
                    "benefit": "Strengthens back and improves posture"
                },
                {
                    "name": "Tricep Dips",
                    "sets": 4,
                    "reps": 24,
                    "cal": 167,
                    "muscle": "Back, Biceps",
                    "benefit": "Improves core stability and balance"
                },
                {
                    "name": "Reverse Lunges",
                    "sets": 4,
                    "reps": 24,
                    "cal": 175,
                    "muscle": "Lower Abs",
                    "benefit": "Targets obliques and improves core rotation"
                }
            ]
        },
        "Yoga": {
            "Beginner": [
                {
                    "name": "Leg Press",
                    "sets": 4,
                    "reps": 25,
                    "cal": 187,
                    "muscle": "Core, Obliques",
                    "benefit": "Builds explosive power"
                },
                {
                    "name": "Kettlebell Swings",
                    "sets": 3,
                    "reps": 16,
                    "cal": 176,
                    "muscle": "Shoulders, Upper Back",
                    "benefit": "Advanced core exercise"
                },
                {
                    "name": "Leg Raises",
                    "sets": 5,
                    "reps": 18,
                    "cal": 180,
                    "muscle": "Glutes, Hamstrings",
                    "benefit": "Improves lower back strength"
                },
                {
                    "name": "Deadlifts",
                    "sets": 3,
                    "reps": 19,
                    "cal": 172,
                    "muscle": "Quadriceps, Calves, Glutes",
                    "benefit": "Improves back strength and posture"
                },
                {
                    "name": "Bench Press",
                    "sets": 4,
                    "reps": 21,
                    "cal": 181,
                    "muscle": "Lower Chest, Triceps",
                    "benefit": "Full body workout"
                },
                {
                    "name": "Calf Raises",
                    "sets": 4,
                    "reps": 18,
                    "cal": 166,
                    "muscle": "Rear Deltoids, Upper Back",
                    "benefit": "Improves balance and leg strength"
                },
                {
                    "name": "Russian Twists",
                    "sets": 4,
                    "reps": 22,
                    "cal": 175,
                    "muscle": "Calves",
                    "benefit": "Improves flexibility"
                },
                {
                    "name": "Push-ups",
                    "sets": 5,
                    "reps": 24,
                    "cal": 167,
                    "muscle": "Lower Abs, Hip Flexors",
                    "benefit": "Builds explosive power"
                }
            ],
            "Intermediate": [
                {
                    "name": "Turkish Get-ups",
                    "sets": 4,
                    "reps": 18,
                    "cal": 181,
                    "muscle": "Back, Biceps",
                    "benefit": "Improves core stability and upper body strength"
                },
                {
                    "name": "Push Ups",
                    "sets": 3,
                    "reps": 23,
                    "cal": 179,
                    "muscle": "Core, Obliques",
                    "benefit": "Strengthens back and improves posture"
                },
                {
                    "name": "Inverted Rows",
                    "sets": 4,
                    "reps": 22,
                    "cal": 184,
                    "muscle": "Shoulders, Triceps",
                    "benefit": "Strengthens shoulders"
                },
                {
                    "name": "Lat Pulldowns",
                    "sets": 5,
                    "reps": 23,
                    "cal": 178,
                    "muscle": "Core, Obliques",
                    "benefit": "Strengthens lower abs"
                },
                {
                    "name": "Thrusters",
                    "sets": 4,
                    "reps": 15,
                    "cal": 166,
                    "muscle": "Legs, Shoulders, Core",
                    "benefit": "Targets obliques and improves core rotation"
                },
                {
                    "name": "Plyo Squats",
                    "sets": 4,
                    "reps": 21,
                    "cal": 179,
                    "muscle": "Core",
                    "benefit": "Combines lower body and upper body strength"
                },
                {
                    "name": "Leg Raises",
                    "sets": 3,
                    "reps": 23,
                    "cal": 185,
                    "muscle": "Legs, Shoulders, Core",
                    "benefit": "Strengthens triceps and chest"
                },
                {
                    "name": "Windshield Wipers",
                    "sets": 5,
                    "reps": 21,
                    "cal": 173,
                    "muscle": "Core",
                    "benefit": "Enhances full-body coordination and stability"
                }
            ],
            "Advanced": [
                {
                    "name": "Prone Cobras",
                    "sets": 5,
                    "reps": 17,
                    "cal": 178,
                    "muscle": "Upper Chest, Triceps",
                    "benefit": "Strengthens back and legs"
                },
                {
                    "name": "Bear Crawls",
                    "sets": 5,
                    "reps": 16,
                    "cal": 169,
                    "muscle": "Chest, Triceps",
                    "benefit": "Builds upper body strength"
                },
                {
                    "name": "Wall Angels",
                    "sets": 4,
                    "reps": 17,
                    "cal": 172,
                    "muscle": "Shoulders, Upper Back",
                    "benefit": "Strengthens lower abs"
                },
                {
                    "name": "Decline Push-ups",
                    "sets": 4,
                    "reps": 15,
                    "cal": 178,
                    "muscle": "Upper Chest, Triceps",
                    "benefit": "Improves unilateral leg strength and balance"
                },
                {
                    "name": "Calf Raises",
                    "sets": 5,
                    "reps": 21,
                    "cal": 169,
                    "muscle": "Upper Back, Rear Deltoids",
                    "benefit": "Improves balance and coordination"
                },
                {
                    "name": "Glute Bridges",
                    "sets": 5,
                    "reps": 23,
                    "cal": 165,
                    "muscle": "Core, Obliques",
                    "benefit": "Targets upper chest"
                },
                {
                    "name": "Plyo Squats",
                    "sets": 2,
                    "reps": 12,
                    "cal": 82,
                    "muscle": "Upper Chest, Triceps",
                    "benefit": "Builds back strength"
                },
                {
                    "name": "Bicycle Crunches",
                    "sets": 4,
                    "reps": 24,
                    "cal": 166,
                    "muscle": "Core, Lower Back",
                    "benefit": "Targets lower abs"
                }
            ]
        }
    },
    "mealDB": {
        "Breakfast": [
            {
                "diet": "Paleo",
                "cal": 1608,
                "protein": 98,
                "carbs": 246,
                "fat": 65
            },
            {
                "diet": "Vegan",
                "cal": 1470,
                "protein": 133,
                "carbs": 332,
                "fat": 88
            },
            {
                "diet": "Low-Carb",
                "cal": 1867,
                "protein": 112,
                "carbs": 280,
                "fat": 74
            },
            {
                "diet": "Keto",
                "cal": 2476,
                "protein": 102,
                "carbs": 258,
                "fat": 68
            },
            {
                "diet": "Low-Carb",
                "cal": 1726,
                "protein": 147,
                "carbs": 369,
                "fat": 98
            }
        ],
        "Lunch": [
            {
                "diet": "Vegan",
                "cal": 1806,
                "protein": 106,
                "carbs": 267,
                "fat": 71
            },
            {
                "diet": "Vegetarian",
                "cal": 1577,
                "protein": 85,
                "carbs": 214,
                "fat": 56
            },
            {
                "diet": "Paleo",
                "cal": 2657,
                "protein": 80,
                "carbs": 203,
                "fat": 54
            },
            {
                "diet": "Vegan",
                "cal": 2587,
                "protein": 69,
                "carbs": 173,
                "fat": 45
            },
            {
                "diet": "Paleo",
                "cal": 1247,
                "protein": 76,
                "carbs": 191,
                "fat": 50
            }
        ],
        "Dinner": [
            {
                "diet": "Vegan",
                "cal": 2569,
                "protein": 71,
                "carbs": 181,
                "fat": 48
            },
            {
                "diet": "Paleo",
                "cal": 2601,
                "protein": 128,
                "carbs": 321,
                "fat": 85
            },
            {
                "diet": "Paleo",
                "cal": 1741,
                "protein": 80,
                "carbs": 202,
                "fat": 53
            },
            {
                "diet": "Keto",
                "cal": 2030,
                "protein": 94,
                "carbs": 235,
                "fat": 62
            },
            {
                "diet": "Low-Carb",
                "cal": 1390,
                "protein": 83,
                "carbs": 205,
                "fat": 55
            }
        ],
        "Snack": [
            {
                "diet": "Keto",
                "cal": 2767,
                "protein": 67,
                "carbs": 170,
                "fat": 46
            },
            {
                "diet": "Low-Carb",
                "cal": 2191,
                "protein": 105,
                "carbs": 262,
                "fat": 70
            },
            {
                "diet": "Keto",
                "cal": 2232,
                "protein": 93,
                "carbs": 231,
                "fat": 61
            },
            {
                "diet": "Paleo",
                "cal": 2455,
                "protein": 118,
                "carbs": 298,
                "fat": 79
            },
            {
                "diet": "Vegan",
                "cal": 2038,
                "protein": 120,
                "carbs": 300,
                "fat": 80
            }
        ]
    },
    "datasetStats": {
        "total_samples": 20000,
        "avg_age": 38.9,
        "avg_weight": 73.9,
        "avg_height": 1.72,
        "avg_bmi": 24.9,
        "avg_calories_burned": 1280,
        "avg_resting_bpm": 62,
        "workout_distribution": {
            "Strength": 5071,
            "Yoga": 5032,
            "HIIT": 4974,
            "Cardio": 4923
        },
        "experience_distribution": {
            "Beginner": 8046,
            "Intermediate": 8031,
            "Advanced": 3923
        }
    },
    "encoders": {
        "gender": {
            "Female": 0,
            "Male": 1
        },
        "workout": {
            "Cardio": 0,
            "HIIT": 1,
            "Strength": 2,
            "Yoga": 3
        },
        "experience": {
            "Beginner": 0,
            "Intermediate": 1,
            "Advanced": 2
        }
    }
};