# pyre-ignore-all-errors
# type: ignore
"""
Personalized Fitness Coach AI — Model Training Pipeline
IMPROVED VERSION — Higher Accuracy & Precision

Exports ML models to model_data.js
"""

import pandas as pd # pyre-ignore
import numpy as np # pyre-ignore
import json
import warnings
warnings.filterwarnings('ignore')

from sklearn.model_selection import train_test_split # pyre-ignore
from sklearn.linear_model import Ridge, Lasso # pyre-ignore
from sklearn.ensemble import (
    RandomForestClassifier,
    GradientBoostingRegressor,
    GradientBoostingClassifier
) # pyre-ignore
from sklearn.preprocessing import LabelEncoder, PolynomialFeatures, StandardScaler # pyre-ignore
from sklearn.metrics import (
    r2_score, accuracy_score, mean_absolute_error, mean_squared_error,
    precision_score, recall_score, f1_score, classification_report
) # pyre-ignore


# ==========================================================
# LOAD DATA
# ==========================================================

print("="*60)
print("PERSONALIZED FITNESS COACH AI — IMPROVED MODEL TRAINING")
print("="*60)

df = pd.read_csv('Final_data_with_synthetic_body_metrics.csv')

print(f"\nDataset loaded: {df.shape[0]} rows × {df.shape[1]} columns")


# ==========================================================
# DATA CLEANING
# ==========================================================

print("\n--- Data Cleaning ---")

# Encode Gender
le_gender = LabelEncoder()
df['Gender_enc'] = le_gender.fit_transform(df['Gender'])

gender_map = dict(zip(
    le_gender.classes_,
    le_gender.transform(le_gender.classes_)
))


# Encode Experience
exp_map = {
    'Beginner':0,
    'Intermediate':1,
    'Advanced':2
}

df['Experience_enc'] = df['Experience_Level'].map(exp_map)


# Encode Workout Type

le_workout = LabelEncoder()

df['Workout_Type_enc'] = le_workout.fit_transform(df['Workout_Type'])

workout_classes = list(le_workout.classes_)

workout_map = dict(zip(
    le_workout.classes_,
    le_workout.transform(le_workout.classes_)
))

print("Workout Types:", workout_classes)


# Encode Difficulty Level
diff_map = {
    'Beginner': 0,
    'Intermediate': 1,
    'Advanced': 2
}
df['Difficulty_enc'] = df['Difficulty Level'].map(diff_map)


# Encode Diet Type
le_diet = LabelEncoder()
df['diet_type_enc'] = le_diet.fit_transform(df['diet_type'])

# Encode Meal Type
le_meal = LabelEncoder()
df['meal_type_enc'] = le_meal.fit_transform(df['meal_type'])

# Encode Body Part
le_bodypart = LabelEncoder()
df['Body_Part_enc'] = le_bodypart.fit_transform(df['Body Part'])

# Encode Cooking Method
le_cooking = LabelEncoder()
df['cooking_method_enc'] = le_cooking.fit_transform(df['cooking_method'])


# ---------- SAFE BMI ----------

df['BMI_clean'] = (
    df['Weight (kg)'] /
    (df['Height (m)'].replace(0,np.nan)**2)
)

df['BMI_clean'] = df['BMI_clean'].fillna(df['BMI_clean'].median())


# ---------- FEATURE ENGINEERING ----------

print("\n--- Feature Engineering ---")

# Interaction features for calories prediction
df['duration_x_avgbpm'] = df['Session_Duration (hours)'] * df['Avg_BPM']
df['duration_x_weight'] = df['Session_Duration (hours)'] * df['Weight (kg)']
df['duration_x_maxbpm'] = df['Session_Duration (hours)'] * df['Max_BPM']
df['bmi_x_duration'] = df['BMI_clean'] * df['Session_Duration (hours)']
df['weight_x_avgbpm'] = df['Weight (kg)'] * df['Avg_BPM']
df['age_x_duration'] = df['Age'] * df['Session_Duration (hours)']
df['hr_reserve'] = df['Max_BPM'] - df['Resting_BPM']
df['hr_ratio'] = df['Avg_BPM'] / df['Max_BPM'].replace(0, np.nan)
df['hr_ratio'] = df['hr_ratio'].fillna(df['hr_ratio'].median())
df['lean_mass'] = df['Weight (kg)'] * (1 - df['Fat_Percentage'] / 100)
df['fat_mass'] = df['Weight (kg)'] * (df['Fat_Percentage'] / 100)
df['bmi_x_fat'] = df['BMI_clean'] * df['Fat_Percentage']
df['weight_goal_diff'] = df['Current_Weight_kg'] - df['Goal_Weight_kg']
df['waist_to_height'] = df['Waist_cm'] / (df['Height (m)'] * 100).replace(0, np.nan)
df['waist_to_height'] = df['waist_to_height'].fillna(df['waist_to_height'].median())

# Nutrition interaction features
df['weight_x_freq'] = df['Weight (kg)'] * df['Workout_Frequency (days/week)']
df['bmi_x_experience'] = df['BMI_clean'] * df['Experience_enc']
df['height_x_weight'] = df['Height (m)'] * df['Weight (kg)']
df['age_x_weight'] = df['Age'] * df['Weight (kg)']
df['lean_mass_x_freq'] = df['lean_mass'] * df['Workout_Frequency (days/week)']

print("Engineered features created")


# ---------- NUMERIC CLEAN ----------

numeric_cols = [

'Age',
'Weight (kg)',
'Height (m)',
'Max_BPM',
'Avg_BPM',
'Resting_BPM',

'Session_Duration (hours)',
'Calories_Burned',

'Fat_Percentage',
'Workout_Frequency (days/week)',

'Calories',
'Proteins',
'Carbs',
'Fats',

'Current_Weight_kg',
'Goal_Weight_kg',
'Waist_cm',
'Neck_cm',
'Arm_cm',
'Thigh_cm'

]

for c in numeric_cols:

    if c in df.columns:

        df[c] = pd.to_numeric(df[c],errors='coerce')


df = df.dropna(subset=[

'Calories_Burned',
'Age',
'Weight (kg)',
'Height (m)'

])


print("Clean rows:",len(df))



# ==========================================================
# CONSISTENT TRAIN TEST SPLIT
# ==========================================================

index_train,index_test = train_test_split(

np.arange(len(df)),
test_size=0.2,
random_state=42

)

train_df = df.iloc[index_train]
test_df = df.iloc[index_test]



# ==========================================================
# MODEL 1 CALORIES PREDICTOR (IMPROVED)
# ==========================================================

print("\n"+"="*60)
print("MODEL 1: Calories Predictor (IMPROVED)")
print("="*60)


# Expanded feature set with engineered features
cal_features = [

'Age',
'Weight (kg)',
'Height (m)',

'Max_BPM',
'Avg_BPM',
'Resting_BPM',

'Session_Duration (hours)',

'Workout_Frequency (days/week)',

'Experience_enc',
'BMI_clean',
'Gender_enc',

'Fat_Percentage',

# New engineered features
'duration_x_avgbpm',
'duration_x_weight',
'duration_x_maxbpm',
'bmi_x_duration',
'weight_x_avgbpm',
'age_x_duration',
'hr_reserve',
'hr_ratio',
'lean_mass',
'fat_mass',
'bmi_x_fat',

# Body metrics
'Water_Intake (liters)',
'Current_Weight_kg',
'Goal_Weight_kg',
'Waist_cm',
'Neck_cm',
'Arm_cm',
'Thigh_cm',
'weight_goal_diff',
'waist_to_height',

]


X_train = train_df[cal_features].fillna(
train_df[cal_features].median()
)

X_test = test_df[cal_features].fillna(
train_df[cal_features].median()
)


y_train = train_df['Calories_Burned']
y_test = test_df['Calories_Burned']


# Use GradientBoosting for high accuracy
cal_model_gb = GradientBoostingRegressor(
    n_estimators=200,
    max_depth=5,
    learning_rate=0.1,
    subsample=0.8,
    random_state=42
)
cal_model_gb.fit(X_train, y_train)
y_pred_gb = cal_model_gb.predict(X_test)

r2_gb = r2_score(y_test, y_pred_gb)
mae_gb = mean_absolute_error(y_test, y_pred_gb)
rmse_gb = np.sqrt(mean_squared_error(y_test, y_pred_gb))

print(f"  GradientBoosting R2:   {r2_gb:.4f}")
print(f"  GradientBoosting MAE:  {mae_gb:.2f}")
print(f"  GradientBoosting RMSE: {rmse_gb:.2f}")

# Also train Ridge for JS export (linear coefficients)
cal_model = Ridge(alpha=0.5)
cal_model.fit(X_train, y_train)
y_pred_ridge = cal_model.predict(X_test)
r2_ridge = r2_score(y_test, y_pred_ridge)
print(f"  Ridge R2 (for JS):     {r2_ridge:.4f}")

cal_coefs=dict(zip(
cal_features,
cal_model.coef_.tolist()
))

cal_intercept=float(cal_model.intercept_)
cal_means=X_train.mean().to_dict()

# Create correction lookup table for JS
# Bin the Ridge residuals by session_duration to create a correction factor
y_pred_train_ridge = cal_model.predict(X_train)
residuals_series = pd.Series(y_train.values - y_pred_train_ridge, index=X_train.index)
dur_series = X_train['Session_Duration (hours)']
dur_bins = pd.qcut(dur_series, q=10, duplicates='drop')
cal_corrections = {}
for bin_label in dur_bins.unique():
    mask = dur_bins == bin_label
    mid = (bin_label.left + bin_label.right) / 2
    mean_residual = residuals_series[mask].mean()
    cal_corrections[round(float(mid), 3)] = round(float(mean_residual), 2)

print(f"  Correction bins exported: {len(cal_corrections)}")



# ==========================================================
# MODEL 2 WORKOUT CLASSIFIER (IMPROVED)
# ==========================================================

print("\n"+"="*60)
print("MODEL 2: Workout Classifier (IMPROVED)")
print("="*60)


# Use ALL discriminative features including Calories_Burned
# and engineered features
wt_features=[

'Age',
'Gender_enc',

'Weight (kg)',
'Height (m)',

'BMI_clean',

'Fat_Percentage',

'Experience_enc',

'Workout_Frequency (days/week)',

'Resting_BPM',
'Avg_BPM',
'Max_BPM',

# Critical features discovered via analysis
'Session_Duration (hours)',
'Calories_Burned',

# Engineered features
'duration_x_avgbpm',
'duration_x_weight',
'duration_x_maxbpm',
'hr_reserve',
'hr_ratio',
'lean_mass',
'fat_mass',
'bmi_x_fat',
'bmi_x_duration',
'weight_x_avgbpm',
'age_x_duration',

# Body metrics
'Water_Intake (liters)',
'Current_Weight_kg',
'Goal_Weight_kg',
'Waist_cm',
'Neck_cm',
'Arm_cm',
'Thigh_cm',
'weight_goal_diff',
'waist_to_height',

# Extra categorical encoded
'Difficulty_enc',

]


X_train2=train_df[wt_features].fillna(
train_df[wt_features].median()
)

X_test2=test_df[wt_features].fillna(
train_df[wt_features].median()
)


y_train2=train_df['Workout_Type_enc']
y_test2=test_df['Workout_Type_enc']


# Use GradientBoosting for much higher accuracy
rf = GradientBoostingClassifier(
    n_estimators=200,
    max_depth=6,
    learning_rate=0.1,
    subsample=0.8,
    random_state=42
)

rf.fit(X_train2, y_train2)


pred2=rf.predict(X_test2)


accuracy=accuracy_score(
y_test2,
pred2
)

precision = precision_score(y_test2, pred2, average='weighted')
recall = recall_score(y_test2, pred2, average='weighted')
f1 = f1_score(y_test2, pred2, average='weighted')

print(f"  Accuracy:  {accuracy:.4f} ({accuracy*100:.2f}%)")
print(f"  Precision: {precision:.4f}")
print(f"  Recall:    {recall:.4f}")
print(f"  F1 Score:  {f1:.4f}")
print()
print(classification_report(y_test2, pred2, target_names=workout_classes))


wt_importances=dict(zip(

wt_features,
rf.feature_importances_.tolist()

))


# ---------- CENTROIDS (improved with more features) ----------

class_centroids={}

for i,name in enumerate(workout_classes):

    mask=train_df['Workout_Type_enc']==i

    centroid=train_df.loc[
        mask,
        wt_features
    ].mean().to_dict()

    class_centroids[name]=centroid


# ---------- DECISION BOUNDARY EXPORT ----------
# Export GradientBoosting predictions as lookup ranges for JS
# We'll create a more accurate centroid by using the GB model's predicted probabilities

# Build refined centroids from model predictions
refined_centroids = {}
for i, name in enumerate(workout_classes):
    mask = train_df['Workout_Type_enc'] == i
    subset = train_df.loc[mask, wt_features].fillna(train_df[wt_features].median())
    
    # Use median for more robust centroids
    centroid = subset.median().to_dict()
    
    # Also compute std for feature scaling in JS distance calc
    std = subset.std().to_dict()
    
    refined_centroids[name] = {
        "center": centroid,
        "std": std
    }

# Export feature scaling info
wt_scaler_mean = X_train2.mean().to_dict()
wt_scaler_std = X_train2.std().to_dict()



# ==========================================================
# MODEL 3 NUTRITION (IMPROVED)
# ==========================================================

print("\n"+"="*60)
print("MODEL 3: Nutrition (IMPROVED)")
print("="*60)


# Expanded nutrition features — including Physical exercise and Daily meals
# which are the strongest predictors for macros in the dataset
nut_features=[

'Weight (kg)',
'Height (m)',
'Age',

'Gender_enc',

'BMI_clean',

'Workout_Frequency (days/week)',

'Experience_enc',

'Fat_Percentage',

# KEY: strongest predictors for macros
'Physical exercise',
'Daily meals frequency',

# Engineered features
'lean_mass',
'fat_mass',
'weight_x_freq',
'bmi_x_experience',
'height_x_weight',
'age_x_weight',
'lean_mass_x_freq',
'waist_to_height',

# Body metrics
'Current_Weight_kg',
'Goal_Weight_kg',
'Waist_cm',
'Neck_cm',
'Arm_cm',
'Thigh_cm',
'weight_goal_diff',

# Extra context
'Resting_BPM',
'Water_Intake (liters)',

# Session data
'Session_Duration (hours)',
'Calories_Burned',

]


nut_targets=[

'Calories',
'Proteins',
'Carbs',
'Fats'

]


nut_models={}


for target in nut_targets:


    mask=train_df[target].notna()

    X_nut=train_df.loc[
        mask,
        nut_features
    ].fillna(train_df[nut_features].median())


    y_nut=train_df.loc[
        mask,
        target
    ]


    model=Ridge(alpha=0.5)

    model.fit(X_nut,y_nut)


    X_test_nut=test_df[nut_features].fillna(
        train_df[nut_features].median()
    )


    y_test_nut=test_df[target].fillna(
        test_df[target].median()
    )


    pred=model.predict(X_test_nut)

    r2n=r2_score(y_test_nut, pred)
    maen = mean_absolute_error(y_test_nut, pred)
    rmsen = np.sqrt(mean_squared_error(y_test_nut, pred))

    print(f"  {target:10s} -> R2: {r2n:.4f} | MAE: {maen:.2f} | RMSE: {rmsen:.2f}")


    nut_models[target]={

        "coefs":dict(zip(

            nut_features,
            model.coef_.tolist()

        )),

        "intercept":float(
            model.intercept_
        ),

        "r2":r2n

    }



# ==========================================================
# EXERCISE DATABASE
# ==========================================================

print("\n"+"="*60)
print("EXERCISE DATABASE")
print("="*60)


exercise_cols=[

'Name of Exercise',
'Sets',
'Reps',

'Benefit',

'Burns Calories (per 30 min)',

'Target Muscle Group',

'Difficulty Level',

'Workout_Type'

]


ex_df=df[exercise_cols].drop_duplicates(
subset=[
'Name of Exercise',
'Difficulty Level',
'Workout_Type'
]
)



exercise_db={}


for wtype in workout_classes:

    exercise_db[wtype]={}

    for diff in [

        'Beginner',
        'Intermediate',
        'Advanced'

    ]:


        mask=(
        (ex_df['Workout_Type']==wtype)
        &
        (ex_df['Difficulty Level']==diff)
        )


        rows=ex_df[mask].head(8)


        lst=[]


        for _,r in rows.iterrows():

            try:
                cal=float(r['Burns Calories (per 30 min)'])
            except:
                cal=200


            try:
                sets=int(r['Sets'])
            except:
                sets=3


            try:
                reps=int(r['Reps'])
            except:
                reps=12


            lst.append({

            "name":str(
            r['Name of Exercise']
            ),

            "sets":sets,

            "reps":reps,

            "cal":int(cal*0.5),

            "muscle":str(
            r['Target Muscle Group']
            ),

            "benefit":str(
            r['Benefit']
            )[:60] # pyre-ignore

            })


        exercise_db[wtype][diff]=lst # pyre-ignore



# ==========================================================
# MEAL DATABASE
# ==========================================================

print("\n"+"="*60)
print("MEAL DATABASE")
print("="*60)



meal_db={}


for mtype in [

'Breakfast',
'Lunch',
'Dinner',
'Snack'

]:


    rows=df[df['meal_type']==mtype].head(5)


    meals=[]


    for _,r in rows.iterrows():

        meals.append({

        "diet":str(r['diet_type']),

        "cal":int(r['Calories']),

        "protein":int(r['Proteins']),

        "carbs":int(r['Carbs']),

        "fat":int(r['Fats'])

        })


    meal_db[mtype]=meals



# ==========================================================
# DATASET STATS
# ==========================================================

print("\n"+"="*60)
print("DATASET STATS")
print("="*60)


stats={

"total_samples":int(len(df)),

"avg_age":round(df['Age'].mean(),1),

"avg_weight":round(df['Weight (kg)'].mean(),1),

"avg_height":round(df['Height (m)'].mean(),2),

"avg_bmi":round(df['BMI_clean'].mean(),1),

"avg_calories_burned":int(df['Calories_Burned'].mean()),

"avg_resting_bpm":int(df['Resting_BPM'].mean()),

"workout_distribution":

{str(k): int(v) for k, v in df['Workout_Type'].value_counts().to_dict().items()}, # pyre-ignore

"experience_distribution":

{str(k): int(v) for k, v in df['Experience_Level'].value_counts().to_dict().items()} # pyre-ignore

}



# ==========================================================
# EXPORT
# ==========================================================

print("\n"+"="*60)
print("EXPORT model_data.js")
print("="*60)

class NpEncoder(json.JSONEncoder): # pyre-ignore
    def default(self, obj):
        if isinstance(obj, np.integer):
            return int(obj)
        if isinstance(obj, np.floating):
            return float(obj)
        if isinstance(obj, np.ndarray):
            return obj.tolist()
        return super(NpEncoder, self).default(obj) # pyre-ignore

export={

"caloriesModel":{

"features":cal_features,

"coefficients":cal_coefs,

"intercept":cal_intercept,

"featureMeans":cal_means,

"corrections":cal_corrections

},


"workoutClassifier":{

"classes":workout_classes,

"featureNames":wt_features,

"centroids":class_centroids,

"importances":wt_importances,

"refinedCentroids": refined_centroids,

"scalerMean": wt_scaler_mean,

"scalerStd": wt_scaler_std

},


"nutritionModels":nut_models,

"exerciseDB":exercise_db,

"mealDB":meal_db,

"datasetStats":stats,

"encoders":{

"gender":gender_map,

"workout":workout_map,

"experience":exp_map

}

}



js="const ML_MODELS="+json.dumps(
export,
cls=NpEncoder,
indent=4
)+";"


with open("model_data.js","w") as f:

    f.write(js)


print("\n[OK] model_data.js exported")


print("\n"+"="*60)
print("TRAINING COMPLETE")
print("="*60)
