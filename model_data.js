const ML_MODELS={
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
            "Fat_Percentage",
            "duration_x_avgbpm",
            "duration_x_weight",
            "duration_x_maxbpm",
            "bmi_x_duration",
            "weight_x_avgbpm",
            "age_x_duration",
            "hr_reserve",
            "hr_ratio",
            "lean_mass",
            "fat_mass",
            "bmi_x_fat",
            "Water_Intake (liters)",
            "Current_Weight_kg",
            "Goal_Weight_kg",
            "Waist_cm",
            "Neck_cm",
            "Arm_cm",
            "Thigh_cm",
            "weight_goal_diff",
            "waist_to_height"
        ],
        "coefficients": {
            "Age": -0.42853589563807104,
            "Weight (kg)": -1.82770341538431,
            "Height (m)": 110.11404885176351,
            "Max_BPM": 2.368005848987201,
            "Avg_BPM": -4.6080211244732645,
            "Resting_BPM": 1.5621673705713424,
            "Session_Duration (hours)": 1280.460384753618,
            "Workout_Frequency (days/week)": -2.9028969197138106,
            "Experience_enc": -0.08282845762382776,
            "BMI_clean": 19.686220803777616,
            "Gender_enc": 1.7153459132085265,
            "Fat_Percentage": 3.153059782008747,
            "duration_x_avgbpm": -2.7946102232483224e-05,
            "duration_x_weight": 1.1812932926686175,
            "duration_x_maxbpm": -0.5410365554713041,
            "bmi_x_duration": -4.033011552692486,
            "weight_x_avgbpm": 0.010788915040866985,
            "age_x_duration": 0.15496941738711617,
            "hr_reserve": 0.8058384808787185,
            "hr_ratio": 638.6446087223316,
            "lean_mass": -0.10396046902808143,
            "fat_mass": -1.7237429188943114,
            "bmi_x_fat": -0.2413687942331591,
            "Water_Intake (liters)": 36.19713111068276,
            "Current_Weight_kg": -1.8277034308844111,
            "Goal_Weight_kg": -0.8056665109668028,
            "Waist_cm": 0.20994224643244924,
            "Neck_cm": 0.44939388783652756,
            "Arm_cm": -0.710475662967786,
            "Thigh_cm": -0.2831211272442582,
            "weight_goal_diff": -1.022036875476407,
            "waist_to_height": -2.700570449883549
        },
        "intercept": -1074.6472863139397,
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
            "Fat_Percentage": 26.10340058175682,
            "duration_x_avgbpm": 181.20737379375,
            "duration_x_weight": 93.0344053125,
            "duration_x_maxbpm": 226.63837445000001,
            "bmi_x_duration": 31.39961009335745,
            "weight_x_avgbpm": 10622.043122575,
            "age_x_duration": 48.850985775000005,
            "hr_reserve": 117.63975062499999,
            "hr_ratio": 0.8026128223871783,
            "lean_mass": 53.7495387711937,
            "fat_mass": 20.098984978806307,
            "bmi_x_fat": 680.6944500268056,
            "Water_Intake (liters)": 2.6232825,
            "Current_Weight_kg": 73.84852375000001,
            "Goal_Weight_kg": 67.85058625,
            "Waist_cm": 86.9874375,
            "Neck_cm": 36.952625,
            "Arm_cm": 31.9645625,
            "Thigh_cm": 56.956625,
            "weight_goal_diff": 5.9979375,
            "waist_to_height": 0.50769272271557
        },
        "corrections": {
            "1.305": -40.21,
            "1.135": -1.75,
            "1.63": 58.89,
            "1.375": -55.51,
            "0.635": 47.73,
            "0.895": -4.07,
            "1.05": 20.12,
            "1.225": -22.35,
            "1.89": 59.32,
            "1.455": -61.16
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
            "Max_BPM",
            "Session_Duration (hours)",
            "Calories_Burned",
            "duration_x_avgbpm",
            "duration_x_weight",
            "duration_x_maxbpm",
            "hr_reserve",
            "hr_ratio",
            "lean_mass",
            "fat_mass",
            "bmi_x_fat",
            "bmi_x_duration",
            "weight_x_avgbpm",
            "age_x_duration",
            "Water_Intake (liters)",
            "Current_Weight_kg",
            "Goal_Weight_kg",
            "Waist_cm",
            "Neck_cm",
            "Arm_cm",
            "Thigh_cm",
            "weight_goal_diff",
            "waist_to_height",
            "Difficulty_enc"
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
                "Max_BPM": 180.00402111083187,
                "Session_Duration (hours)": 1.2683312390047752,
                "Calories_Burned": 1213.6446795677305,
                "duration_x_avgbpm": 181.93619502387537,
                "duration_x_weight": 94.02578680573008,
                "duration_x_maxbpm": 228.42808301080677,
                "hr_reserve": 117.75287258105053,
                "hr_ratio": 0.7997552921970297,
                "lean_mass": 53.93112599071524,
                "fat_mass": 20.157755637834658,
                "bmi_x_fat": 682.7567043703411,
                "bmi_x_duration": 31.71671998717819,
                "weight_x_avgbpm": 10631.479243478261,
                "age_x_duration": 49.08552646393566,
                "Water_Intake (liters)": 2.635536566976627,
                "Current_Weight_kg": 74.0888816285499,
                "Goal_Weight_kg": 68.08837898969591,
                "Waist_cm": 86.98567479266147,
                "Neck_cm": 36.92912792158834,
                "Arm_cm": 31.98240764011058,
                "Thigh_cm": 57.021613470721285,
                "weight_goal_diff": 6.000502638853983,
                "waist_to_height": 0.5075581527153825,
                "Difficulty_enc": 0.9856747926614727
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
                "Max_BPM": 179.78859529233105,
                "Session_Duration (hours)": 1.2594431789420402,
                "Calories_Burned": 1658.8927107061504,
                "duration_x_avgbpm": 181.28973912933435,
                "duration_x_weight": 93.1897696785624,
                "duration_x_maxbpm": 226.3228988357378,
                "hr_reserve": 117.3751176917236,
                "hr_ratio": 0.8039073156650615,
                "lean_mass": 53.79637013465913,
                "fat_mass": 20.107606073895678,
                "bmi_x_fat": 681.991393878492,
                "bmi_x_duration": 31.46050093660207,
                "weight_x_avgbpm": 10640.326809896227,
                "age_x_duration": 48.74170969374842,
                "Water_Intake (liters)": 2.6183092887876485,
                "Current_Weight_kg": 73.9039762085548,
                "Goal_Weight_kg": 67.91334092634777,
                "Waist_cm": 86.92027334851936,
                "Neck_cm": 36.98000506200962,
                "Arm_cm": 31.901543912933434,
                "Thigh_cm": 57.029612756264235,
                "weight_goal_diff": 5.990635282207037,
                "waist_to_height": 0.5074536109010171,
                "Difficulty_enc": 0.9987344975955454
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
                "Max_BPM": 179.73862450787402,
                "Session_Duration (hours)": 1.2624778543307085,
                "Calories_Burned": 1358.9835556102362,
                "duration_x_avgbpm": 181.60488816437007,
                "duration_x_weight": 92.42371771653545,
                "duration_x_maxbpm": 226.94787625492128,
                "hr_reserve": 117.5986909448819,
                "hr_ratio": 0.8032985628813951,
                "lean_mass": 53.33983224206001,
                "fat_mass": 19.89889069101086,
                "bmi_x_fat": 674.0645294820051,
                "bmi_x_duration": 31.196072185022917,
                "weight_x_avgbpm": 10532.254061958662,
                "age_x_duration": 49.08784291338582,
                "Water_Intake (liters)": 2.633125,
                "Current_Weight_kg": 73.23872293307087,
                "Goal_Weight_kg": 67.24733513779529,
                "Waist_cm": 87.13656496062993,
                "Neck_cm": 37.00418307086614,
                "Arm_cm": 31.983759842519685,
                "Thigh_cm": 56.76919291338583,
                "weight_goal_diff": 5.991387795275591,
                "waist_to_height": 0.508829660631264,
                "Difficulty_enc": 1.0051673228346456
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
                "Max_BPM": 179.97498002995508,
                "Session_Duration (hours)": 1.2494083874188717,
                "Calories_Burned": 894.2491837244135,
                "duration_x_avgbpm": 179.99896053419872,
                "duration_x_weight": 92.51600361957064,
                "duration_x_maxbpm": 224.85788979031452,
                "hr_reserve": 117.83004493260111,
                "hr_ratio": 0.803478703644589,
                "lean_mass": 53.938625408954856,
                "fat_mass": 20.235099004425074,
                "bmi_x_fat": 684.0928678758144,
                "bmi_x_duration": 31.231067424934913,
                "weight_x_avgbpm": 10685.726988941587,
                "age_x_duration": 48.485515227159254,
                "Water_Intake (liters)": 2.606030953569645,
                "Current_Weight_kg": 74.17372441337993,
                "Goal_Weight_kg": 68.16448826759859,
                "Waist_cm": 86.90414378432351,
                "Neck_cm": 36.89665501747379,
                "Arm_cm": 31.989515726410385,
                "Thigh_cm": 57.01023464802796,
                "weight_goal_diff": 6.009236145781328,
                "waist_to_height": 0.5069088158560253,
                "Difficulty_enc": 0.9975037443834248
            }
        },
        "importances": {
            "Age": 8.212848382376627e-05,
            "Gender_enc": 9.746493563961727e-06,
            "Weight (kg)": 7.186528062681328e-05,
            "Height (m)": 0.0003053924584066606,
            "BMI_clean": 7.717527357060597e-05,
            "Fat_Percentage": 5.353421197633098e-05,
            "Experience_enc": 9.838407314627005e-06,
            "Workout_Frequency (days/week)": 1.0050549797288197e-05,
            "Resting_BPM": 0.00011465479672456415,
            "Avg_BPM": 8.651291067506524e-05,
            "Max_BPM": 6.037572756358837e-05,
            "Session_Duration (hours)": 0.40887833705602306,
            "Calories_Burned": 0.5845118270935304,
            "duration_x_avgbpm": 0.0005680228291581815,
            "duration_x_weight": 0.0006722771995470826,
            "duration_x_maxbpm": 0.0013652844554699253,
            "hr_reserve": 0.00033196983466206726,
            "hr_ratio": 0.0001541056873824966,
            "lean_mass": 0.00013304363246342252,
            "fat_mass": 0.0001870955628545559,
            "bmi_x_fat": 7.802120426304778e-05,
            "bmi_x_duration": 0.000543463673208452,
            "weight_x_avgbpm": 0.00014526159771207207,
            "age_x_duration": 0.000680626607009106,
            "Water_Intake (liters)": 0.00046197277507593096,
            "Current_Weight_kg": 8.782861847408412e-05,
            "Goal_Weight_kg": 0.00010173983799965812,
            "Waist_cm": 3.1514543989653437e-05,
            "Neck_cm": 2.386614530961312e-05,
            "Arm_cm": 3.923827445579793e-05,
            "Thigh_cm": 2.2900759532084987e-05,
            "weight_goal_diff": 3.0928477427472156e-05,
            "waist_to_height": 5.7554515416648256e-05,
            "Difficulty_enc": 1.1845024991773348e-05
        },
        "refinedCentroids": {
            "Cardio": {
                "center": {
                    "Age": 39.72,
                    "Gender_enc": 1.0,
                    "Weight (kg)": 70.45,
                    "Height (m)": 1.71,
                    "BMI_clean": 24.329513232514177,
                    "Fat_Percentage": 25.92736989856157,
                    "Experience_enc": 1.0,
                    "Workout_Frequency (days/week)": 3.0,
                    "Resting_BPM": 62.32,
                    "Avg_BPM": 142.71,
                    "Max_BPM": 180.71,
                    "Session_Duration (hours)": 1.27,
                    "Calories_Burned": 1180.27,
                    "duration_x_avgbpm": 179.6795,
                    "duration_x_weight": 88.29480000000001,
                    "duration_x_maxbpm": 225.9881,
                    "hr_reserve": 118.22999999999999,
                    "hr_ratio": 0.7913943902684226,
                    "lean_mass": 51.465286729216814,
                    "fat_mass": 18.309376314879913,
                    "bmi_x_fat": 630.3078985170707,
                    "bmi_x_duration": 30.969754253308125,
                    "weight_x_avgbpm": 10104.368,
                    "age_x_duration": 47.07640000000001,
                    "Water_Intake (liters)": 2.62,
                    "Current_Weight_kg": 70.45,
                    "Goal_Weight_kg": 64.07,
                    "Waist_cm": 87.0,
                    "Neck_cm": 37.0,
                    "Arm_cm": 32.0,
                    "Thigh_cm": 57.0,
                    "weight_goal_diff": 6.0,
                    "waist_to_height": 0.5053763440860215,
                    "Difficulty_enc": 1.0
                },
                "std": {
                    "Age": 12.152957540677445,
                    "Gender_enc": 0.49993773486229337,
                    "Weight (kg)": 21.067444896579154,
                    "Height (m)": 0.12899822937161395,
                    "BMI_clean": 6.698187267245835,
                    "Fat_Percentage": 5.007215865124676,
                    "Experience_enc": 0.7319368275937085,
                    "Workout_Frequency (days/week)": 1.1300696291203185,
                    "Resting_BPM": 7.3024387004039335,
                    "Avg_BPM": 14.252594562010296,
                    "Max_BPM": 11.535096871925374,
                    "Session_Duration (hours)": 0.33950756913357966,
                    "Calories_Burned": 387.51092890910655,
                    "duration_x_avgbpm": 52.48015391658859,
                    "duration_x_weight": 36.03431221916627,
                    "duration_x_maxbpm": 63.509892730814826,
                    "hr_reserve": 13.606011928551991,
                    "hr_ratio": 0.09602750175005788,
                    "lean_mass": 12.428161539066345,
                    "fat_mass": 9.183971347829534,
                    "bmi_x_fat": 307.28501365558344,
                    "bmi_x_duration": 11.782588489771596,
                    "weight_x_avgbpm": 3267.6991335903144,
                    "age_x_duration": 20.1041448242393,
                    "Water_Intake (liters)": 0.6085290661020035,
                    "Current_Weight_kg": 21.067444896579154,
                    "Goal_Weight_kg": 21.189846888842073,
                    "Waist_cm": 10.102817126534685,
                    "Neck_cm": 4.288256499957041,
                    "Arm_cm": 4.281708042873331,
                    "Thigh_cm": 7.111376768804541,
                    "weight_goal_diff": 1.992570350070598,
                    "waist_to_height": 0.06978458160900448,
                    "Difficulty_enc": 0.8137492852477677
                }
            },
            "HIIT": {
                "center": {
                    "Age": 39.98,
                    "Gender_enc": 1.0,
                    "Weight (kg)": 69.75,
                    "Height (m)": 1.71,
                    "BMI_clean": 24.03456656764785,
                    "Fat_Percentage": 25.728579594935315,
                    "Experience_enc": 1.0,
                    "Workout_Frequency (days/week)": 3.0,
                    "Resting_BPM": 62.92,
                    "Avg_BPM": 143.16,
                    "Max_BPM": 180.12,
                    "Session_Duration (hours)": 1.27,
                    "Calories_Burned": 1610.4,
                    "duration_x_avgbpm": 180.1708,
                    "duration_x_weight": 88.1761,
                    "duration_x_maxbpm": 225.09299999999996,
                    "hr_reserve": 117.73999999999998,
                    "hr_ratio": 0.7985615895654294,
                    "lean_mass": 51.183590557295446,
                    "fat_mass": 18.048448449466694,
                    "bmi_x_fat": 617.5975796401274,
                    "bmi_x_duration": 30.625925820012004,
                    "weight_x_avgbpm": 10069.557999999999,
                    "age_x_duration": 47.2648,
                    "Water_Intake (liters)": 2.61,
                    "Current_Weight_kg": 69.75,
                    "Goal_Weight_kg": 63.71,
                    "Waist_cm": 87.0,
                    "Neck_cm": 37.0,
                    "Arm_cm": 32.0,
                    "Thigh_cm": 57.0,
                    "weight_goal_diff": 6.0,
                    "waist_to_height": 0.5027932960893855,
                    "Difficulty_enc": 1.0
                },
                "std": {
                    "Age": 12.211099219610865,
                    "Gender_enc": 0.500058658202318,
                    "Weight (kg)": 21.33932667981322,
                    "Height (m)": 0.12698285459609504,
                    "BMI_clean": 6.841205722563178,
                    "Fat_Percentage": 5.0375418715137945,
                    "Experience_enc": 0.7427633587905251,
                    "Workout_Frequency (days/week)": 1.1168489494066685,
                    "Resting_BPM": 7.324664769064976,
                    "Avg_BPM": 14.320226978204547,
                    "Max_BPM": 11.5087508049131,
                    "Session_Duration (hours)": 0.3443532095244511,
                    "Calories_Burned": 537.4986970365763,
                    "duration_x_avgbpm": 52.98429524467165,
                    "duration_x_weight": 36.33342665080546,
                    "duration_x_maxbpm": 63.45383575732441,
                    "hr_reserve": 13.496245069172307,
                    "hr_ratio": 0.09751293022121263,
                    "lean_mass": 12.567420583871824,
                    "fat_mass": 9.308867210433977,
                    "bmi_x_fat": 313.43869697937566,
                    "bmi_x_duration": 11.842623181781327,
                    "weight_x_avgbpm": 3303.34668861169,
                    "age_x_duration": 20.33450112595955,
                    "Water_Intake (liters)": 0.6006919019140252,
                    "Current_Weight_kg": 21.33932667981322,
                    "Goal_Weight_kg": 21.463950045822475,
                    "Waist_cm": 9.942262255679273,
                    "Neck_cm": 4.291452216506278,
                    "Arm_cm": 4.28464141394693,
                    "Thigh_cm": 7.283126594344275,
                    "weight_goal_diff": 2.006107983605061,
                    "waist_to_height": 0.06870885027287148,
                    "Difficulty_enc": 0.8183022982142842
                }
            },
            "Strength": {
                "center": {
                    "Age": 39.8,
                    "Gender_enc": 0.0,
                    "Weight (kg)": 69.35499999999999,
                    "Height (m)": 1.71,
                    "BMI_clean": 24.03797000033112,
                    "Fat_Percentage": 25.828430386695146,
                    "Experience_enc": 1.0,
                    "Workout_Frequency (days/week)": 4.0,
                    "Resting_BPM": 62.07,
                    "Avg_BPM": 143.0,
                    "Max_BPM": 179.805,
                    "Session_Duration (hours)": 1.27,
                    "Calories_Burned": 1317.6,
                    "duration_x_avgbpm": 179.58979999999997,
                    "duration_x_weight": 86.91614999999999,
                    "duration_x_maxbpm": 224.8804,
                    "hr_reserve": 117.31,
                    "hr_ratio": 0.7943215193021417,
                    "lean_mass": 50.8445392049166,
                    "fat_mass": 18.00961164726953,
                    "bmi_x_fat": 621.0210816126092,
                    "bmi_x_duration": 30.222791021545444,
                    "weight_x_avgbpm": 9932.7084,
                    "age_x_duration": 46.83205,
                    "Water_Intake (liters)": 2.61,
                    "Current_Weight_kg": 69.35499999999999,
                    "Goal_Weight_kg": 63.355000000000004,
                    "Waist_cm": 87.0,
                    "Neck_cm": 37.0,
                    "Arm_cm": 32.0,
                    "Thigh_cm": 57.0,
                    "weight_goal_diff": 6.0,
                    "waist_to_height": 0.5061728395061729,
                    "Difficulty_enc": 1.0
                },
                "std": {
                    "Age": 11.973496851422054,
                    "Gender_enc": 0.49993888931026453,
                    "Weight (kg)": 20.839785274233424,
                    "Height (m)": 0.12743832798980959,
                    "BMI_clean": 6.512084612423918,
                    "Fat_Percentage": 4.977999978269231,
                    "Experience_enc": 0.7519289191945773,
                    "Workout_Frequency (days/week)": 1.1194654693677297,
                    "Resting_BPM": 7.256758966442055,
                    "Avg_BPM": 14.187542505561401,
                    "Max_BPM": 11.557007559442786,
                    "Session_Duration (hours)": 0.3389470411852749,
                    "Calories_Burned": 434.2997370966456,
                    "duration_x_avgbpm": 52.36607795766549,
                    "duration_x_weight": 35.41809560387777,
                    "duration_x_maxbpm": 63.047394604848016,
                    "hr_reserve": 13.482469368394973,
                    "hr_ratio": 0.09641720495913388,
                    "lean_mass": 12.325591301200697,
                    "fat_mass": 9.05379455267935,
                    "bmi_x_fat": 299.32236115398945,
                    "bmi_x_duration": 11.412987263318447,
                    "weight_x_avgbpm": 3215.885345089112,
                    "age_x_duration": 20.437531446112644,
                    "Water_Intake (liters)": 0.6110561686743045,
                    "Current_Weight_kg": 20.839785274233424,
                    "Goal_Weight_kg": 20.932428340948988,
                    "Waist_cm": 10.04529743722044,
                    "Neck_cm": 4.316454756022742,
                    "Arm_cm": 4.300230610144061,
                    "Thigh_cm": 7.219383194721103,
                    "weight_goal_diff": 2.0102309432492604,
                    "waist_to_height": 0.0690048269654344,
                    "Difficulty_enc": 0.816530464865986
                }
            },
            "Yoga": {
                "center": {
                    "Age": 39.925,
                    "Gender_enc": 1.0,
                    "Weight (kg)": 70.215,
                    "Height (m)": 1.71,
                    "BMI_clean": 24.18472321919218,
                    "Fat_Percentage": 25.874500636098304,
                    "Experience_enc": 1.0,
                    "Workout_Frequency (days/week)": 4.0,
                    "Resting_BPM": 62.24,
                    "Avg_BPM": 143.18,
                    "Max_BPM": 180.345,
                    "Session_Duration (hours)": 1.26,
                    "Calories_Burned": 871.2,
                    "duration_x_avgbpm": 178.95600000000002,
                    "duration_x_weight": 86.84275,
                    "duration_x_maxbpm": 224.3646,
                    "hr_reserve": 118.05499999999999,
                    "hr_ratio": 0.7963232688717172,
                    "lean_mass": 51.27368124505932,
                    "fat_mass": 18.24184842739608,
                    "bmi_x_fat": 623.308576427533,
                    "bmi_x_duration": 30.244331758735225,
                    "weight_x_avgbpm": 10079.7123,
                    "age_x_duration": 46.2508,
                    "Water_Intake (liters)": 2.6,
                    "Current_Weight_kg": 70.215,
                    "Goal_Weight_kg": 63.95,
                    "Waist_cm": 87.0,
                    "Neck_cm": 37.0,
                    "Arm_cm": 32.0,
                    "Thigh_cm": 57.0,
                    "weight_goal_diff": 6.0,
                    "waist_to_height": 0.5056818181818182,
                    "Difficulty_enc": 1.0
                },
                "std": {
                    "Age": 12.207933682971321,
                    "Gender_enc": 0.5000614209443248,
                    "Weight (kg)": 21.3953223424016,
                    "Height (m)": 0.12641051701295722,
                    "BMI_clean": 6.724285099076599,
                    "Fat_Percentage": 4.9616291492784494,
                    "Experience_enc": 0.748871675802851,
                    "Workout_Frequency (days/week)": 1.117046431613335,
                    "Resting_BPM": 7.290283916542728,
                    "Avg_BPM": 14.260209248081502,
                    "Max_BPM": 11.431623492204254,
                    "Session_Duration (hours)": 0.34061818585313136,
                    "Calories_Burned": 289.5703065327587,
                    "duration_x_avgbpm": 52.30975768322508,
                    "duration_x_weight": 35.67989332548336,
                    "duration_x_maxbpm": 63.16840990539893,
                    "hr_reserve": 13.171523058226269,
                    "hr_ratio": 0.09586966600784481,
                    "lean_mass": 12.676202278407112,
                    "fat_mass": 9.239360759626166,
                    "bmi_x_fat": 307.04009235067,
                    "bmi_x_duration": 11.767671685671035,
                    "weight_x_avgbpm": 3306.581157696419,
                    "age_x_duration": 20.27015226660258,
                    "Water_Intake (liters)": 0.6048013658840565,
                    "Current_Weight_kg": 21.3953223424016,
                    "Goal_Weight_kg": 21.542752114444585,
                    "Waist_cm": 10.054224908224581,
                    "Neck_cm": 4.227288295868647,
                    "Arm_cm": 4.290324150164583,
                    "Thigh_cm": 7.189786423034182,
                    "weight_goal_diff": 1.9839970414106254,
                    "waist_to_height": 0.06889301086981625,
                    "Difficulty_enc": 0.8122002049340052
                }
            }
        },
        "scalerMean": {
            "Age": 38.828982499999995,
            "Gender_enc": 0.50075,
            "Weight (kg)": 73.84852375000001,
            "Height (m)": 1.7224875,
            "BMI_clean": 24.92200279859471,
            "Fat_Percentage": 26.10340058175682,
            "Experience_enc": 0.7899375,
            "Workout_Frequency (days/week)": 3.4896875,
            "Resting_BPM": 62.236391875,
            "Avg_BPM": 143.751341875,
            "Max_BPM": 179.8761425,
            "Session_Duration (hours)": 1.259911875,
            "Calories_Burned": 1280.5405425,
            "duration_x_avgbpm": 181.20737379375,
            "duration_x_weight": 93.0344053125,
            "duration_x_maxbpm": 226.63837445000001,
            "hr_reserve": 117.63975062499999,
            "hr_ratio": 0.8026128223871783,
            "lean_mass": 53.7495387711937,
            "fat_mass": 20.098984978806307,
            "bmi_x_fat": 680.6944500268056,
            "bmi_x_duration": 31.39961009335745,
            "weight_x_avgbpm": 10622.043122575,
            "age_x_duration": 48.850985775000005,
            "Water_Intake (liters)": 2.6232825,
            "Current_Weight_kg": 73.84852375000001,
            "Goal_Weight_kg": 67.85058625,
            "Waist_cm": 86.9874375,
            "Neck_cm": 36.952625,
            "Arm_cm": 31.9645625,
            "Thigh_cm": 56.956625,
            "weight_goal_diff": 5.9979375,
            "waist_to_height": 0.50769272271557,
            "Difficulty_enc": 0.9968125
        },
        "scalerStd": {
            "Age": 12.134834511757173,
            "Gender_enc": 0.5000150632145647,
            "Weight (kg)": 21.16126132806119,
            "Height (m)": 0.12745049066391684,
            "BMI_clean": 6.694117608878961,
            "Fat_Percentage": 4.995643505682318,
            "Experience_enc": 0.7442082110942416,
            "Workout_Frequency (days/week)": 1.1208131718663639,
            "Resting_BPM": 7.29347910653937,
            "Avg_BPM": 14.255586588332049,
            "Max_BPM": 11.507842062980485,
            "Session_Duration (hours)": 0.34088326238082606,
            "Calories_Burned": 502.9371907529516,
            "duration_x_avgbpm": 52.533887957361614,
            "duration_x_weight": 35.86698592450141,
            "duration_x_maxbpm": 63.300386467705714,
            "hr_reserve": 13.439568812639749,
            "hr_ratio": 0.09646111129077564,
            "lean_mass": 12.500557733830453,
            "fat_mass": 9.196084391753255,
            "bmi_x_fat": 306.7582920204117,
            "bmi_x_duration": 11.701794008923459,
            "weight_x_avgbpm": 3273.4587031940364,
            "age_x_duration": 20.28731842207596,
            "Water_Intake (liters)": 0.6063757031841631,
            "Current_Weight_kg": 21.16126132806119,
            "Goal_Weight_kg": 21.282987354709682,
            "Waist_cm": 10.036045028848893,
            "Neck_cm": 4.280876192812184,
            "Arm_cm": 4.289050761050827,
            "Thigh_cm": 7.201274870247615,
            "weight_goal_diff": 1.9981072977050234,
            "waist_to_height": 0.06909601501349102,
            "Difficulty_enc": 0.8151495992442566
        }
    },
    "nutritionModels": {
        "Calories": {
            "coefs": {
                "Weight (kg)": 7.494738123871951,
                "Height (m)": 32.959091733122705,
                "Age": -0.060809222248751155,
                "Gender_enc": -1.6392779230295493,
                "BMI_clean": 3.188139869714516,
                "Workout_Frequency (days/week)": -1.0076077177358822,
                "Experience_enc": -3.6196835048189633,
                "Fat_Percentage": 1.746233946254634,
                "Physical exercise": 20.73158665009533,
                "Daily meals frequency": 3.7429769046636157,
                "lean_mass": 5.757330433603059,
                "fat_mass": 1.737407868907868,
                "weight_x_freq": 0.007271350401281857,
                "bmi_x_experience": 0.25668995393715877,
                "height_x_weight": 0.23706838742535308,
                "age_x_weight": 0.0030297276967116513,
                "lean_mass_x_freq": 0.0030605840512515333,
                "waist_to_height": -39.786274724809815,
                "Current_Weight_kg": 7.4947382030588665,
                "Goal_Weight_kg": 3.987939739539627,
                "Waist_cm": 0.040323661476413176,
                "Neck_cm": 0.03076367827287748,
                "Arm_cm": 0.029732790074819073,
                "Thigh_cm": 0.042879490425723886,
                "weight_goal_diff": 3.5067983872794555,
                "Resting_BPM": -0.1812783740640755,
                "Water_Intake (liters)": 3.8073130056933375,
                "Session_Duration (hours)": 52.31443525483049,
                "Calories_Burned": 0.020093658625255906
            },
            "intercept": -36.74374241368173,
            "r2": 0.9611441141382184
        },
        "Proteins": {
            "coefs": {
                "Weight (kg)": 0.3354737378370546,
                "Height (m)": -1.1285891108130996,
                "Age": -0.07669657185801221,
                "Gender_enc": -0.052995754459370985,
                "BMI_clean": -0.894331917220564,
                "Workout_Frequency (days/week)": 0.3938392986390666,
                "Experience_enc": 0.23414256806270986,
                "Fat_Percentage": -0.6769964653505718,
                "Physical exercise": 14.575693041841278,
                "Daily meals frequency": 4.280923982667993,
                "lean_mass": -0.18252649918827926,
                "fat_mass": 0.5180002381676717,
                "weight_x_freq": 0.02015575995800077,
                "bmi_x_experience": -0.015827824184048146,
                "height_x_weight": -0.3241365147732957,
                "age_x_weight": 0.0017781757707793513,
                "lean_mass_x_freq": -0.03556953863024209,
                "waist_to_height": -0.5920963219518826,
                "Current_Weight_kg": 0.3354737371715221,
                "Goal_Weight_kg": 0.14482784959714248,
                "Waist_cm": 0.0014392575411724731,
                "Neck_cm": 0.018798730361306602,
                "Arm_cm": 0.0037341728760256518,
                "Thigh_cm": 0.0046822026115148985,
                "weight_goal_diff": 0.19064587864670848,
                "Resting_BPM": 0.07920295006369588,
                "Water_Intake (liters)": -0.6832670795676725,
                "Session_Duration (hours)": -0.042906529178451246,
                "Calories_Burned": -0.0003442853779970931
            },
            "intercept": 97.9887669943072,
            "r2": 0.42494298428139865
        },
        "Carbs": {
            "coefs": {
                "Weight (kg)": 0.8037556162338623,
                "Height (m)": -2.220772343238793,
                "Age": -0.19569449760105104,
                "Gender_enc": -0.11290757478892888,
                "BMI_clean": -2.1160920220532415,
                "Workout_Frequency (days/week)": 1.016090098341652,
                "Experience_enc": 0.5645138152558808,
                "Fat_Percentage": -1.6858165221310388,
                "Physical exercise": 36.44798013569756,
                "Daily meals frequency": 10.713718307001043,
                "lean_mass": -0.47754675598900576,
                "fat_mass": 1.2813023742521172,
                "weight_x_freq": 0.047642523222472345,
                "bmi_x_experience": -0.03795835478231438,
                "height_x_weight": -0.7736036993750451,
                "age_x_weight": 0.004485282247579529,
                "lean_mass_x_freq": -0.08572686033720496,
                "waist_to_height": -2.711677159111693,
                "Current_Weight_kg": 0.8037556146254548,
                "Goal_Weight_kg": 0.345288577739967,
                "Waist_cm": 0.010579330493714892,
                "Neck_cm": 0.05026703595334313,
                "Arm_cm": 0.005363748155997347,
                "Thigh_cm": 0.012652217100489579,
                "weight_goal_diff": 0.458467015195715,
                "Resting_BPM": 0.1968369861887542,
                "Water_Intake (liters)": -1.6998910136006726,
                "Session_Duration (hours)": -0.09720079486630162,
                "Calories_Burned": -0.0008533500906957841
            },
            "intercept": 243.84565418738845,
            "r2": 0.4246751531524293
        },
        "Fats": {
            "coefs": {
                "Weight (kg)": 0.21422773815406387,
                "Height (m)": -0.5837041412020286,
                "Age": -0.05141768816014513,
                "Gender_enc": -0.02632968114012762,
                "BMI_clean": -0.5654049361765998,
                "Workout_Frequency (days/week)": 0.26463344597347455,
                "Experience_enc": 0.17795500826209065,
                "Fat_Percentage": -0.4524481153181204,
                "Physical exercise": 9.718673091002744,
                "Daily meals frequency": 2.8536492392627424,
                "lean_mass": -0.12729241761023347,
                "fat_mass": 0.3415201565007926,
                "weight_x_freq": 0.013002209238985615,
                "bmi_x_experience": -0.011038628346196578,
                "height_x_weight": -0.20575097414560692,
                "age_x_weight": 0.001187896166714396,
                "lean_mass_x_freq": -0.023143488518244115,
                "waist_to_height": -0.10151907542907881,
                "Current_Weight_kg": 0.21422773773896467,
                "Goal_Weight_kg": 0.0925618276428424,
                "Waist_cm": -0.0009376246528284735,
                "Neck_cm": 0.013541309679253401,
                "Arm_cm": 0.0020889511023349534,
                "Thigh_cm": 0.0034190222440702283,
                "weight_goal_diff": 0.12166590452509805,
                "Resting_BPM": 0.05331114604188035,
                "Water_Intake (liters)": -0.4566003376129122,
                "Session_Duration (hours)": -0.03892514225355101,
                "Calories_Burned": -0.00022484382175767465
            },
            "intercept": 64.9858843947755,
            "r2": 0.4246735981342993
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