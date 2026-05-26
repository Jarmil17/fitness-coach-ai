# pyre-ignore-all-errors
# type: ignore
"""
Personalized Fitness Coach AI — Comprehensive Model Evaluation
Matches the IMPROVED training pipeline
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import Ridge
from sklearn.ensemble import GradientBoostingRegressor, GradientBoostingClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import (
    r2_score, accuracy_score, mean_absolute_error, mean_squared_error,
    precision_score, recall_score, f1_score, classification_report
)
import warnings
warnings.filterwarnings('ignore')

print("="*70)
print("PERSONALIZED FITNESS COACH AI — IMPROVED MODEL EVALUATION")
print("="*70)

# 1. LOAD DATA
df = pd.read_csv('Final_data_with_synthetic_body_metrics.csv')
print(f"Dataset: {df.shape[0]} rows x {df.shape[1]} columns")

# 2. PREPROCESSING
le_gender = LabelEncoder()
df['Gender_enc'] = le_gender.fit_transform(df['Gender'])

le_workout = LabelEncoder()
df['Workout_Type_enc'] = le_workout.fit_transform(df['Workout_Type'])
workout_classes = list(le_workout.classes_)

exp_map = {'Beginner': 0, 'Intermediate': 1, 'Advanced': 2}
df['Experience_enc'] = df['Experience_Level'].map(exp_map)

# BMI
df['BMI_clean'] = (df['Weight (kg)'] / (df['Height (m)'].replace(0, np.nan)**2)).fillna(24.5)

# 3. FEATURE ENGINEERING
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
df['weight_x_freq'] = df['Weight (kg)'] * df['Workout_Frequency (days/week)']
df['bmi_x_experience'] = df['BMI_clean'] * df['Experience_enc']
df['height_x_weight'] = df['Height (m)'] * df['Weight (kg)']
df['age_x_weight'] = df['Age'] * df['Weight (kg)']
df['lean_mass_x_freq'] = df['lean_mass'] * df['Workout_Frequency (days/week)']

df = df.dropna(subset=['Calories_Burned', 'Age', 'Weight (kg)', 'Height (m)'])
print(f"Clean rows: {len(df)}")

# Split
index_train, index_test = train_test_split(np.arange(len(df)), test_size=0.2, random_state=42)
train_df = df.iloc[index_train]
test_df = df.iloc[index_test]

# ======================================================================
# MODEL 1: CALORIES PREDICTOR
# ======================================================================
print("\n" + "="*70)
print("MODEL 1: CALORIES PREDICTOR")
print("="*70)

cal_features = [
    'Age', 'Weight (kg)', 'Height (m)', 'Max_BPM', 'Avg_BPM', 'Resting_BPM',
    'Session_Duration (hours)', 'Workout_Frequency (days/week)', 'Experience_enc',
    'BMI_clean', 'Gender_enc', 'Fat_Percentage',
    'duration_x_avgbpm', 'duration_x_weight', 'duration_x_maxbpm', 'bmi_x_duration',
    'weight_x_avgbpm', 'age_x_duration', 'hr_reserve', 'hr_ratio', 'lean_mass',
    'fat_mass', 'bmi_x_fat', 'Water_Intake (liters)', 'Current_Weight_kg',
    'Goal_Weight_kg', 'Waist_cm', 'Neck_cm', 'Arm_cm', 'Thigh_cm',
    'weight_goal_diff', 'waist_to_height'
]

X_train = train_df[cal_features].fillna(train_df[cal_features].median())
X_test = test_df[cal_features].fillna(train_df[cal_features].median())
y_train = train_df['Calories_Burned']
y_test = test_df['Calories_Burned']

cal_gb = GradientBoostingRegressor(n_estimators=300, learning_rate=0.05, max_depth=6, subsample=0.8, random_state=42)
cal_gb.fit(X_train, y_train)
y_pred_gb = cal_gb.predict(X_test)

cal_ridge = Ridge(alpha=0.5)
cal_ridge.fit(X_train, y_train)
y_pred_ridge = cal_ridge.predict(X_test)

print(f"  GradientBoosting R2:   {r2_score(y_test, y_pred_gb):.4f}")
print(f"  Ridge Regression R2:   {r2_score(y_test, y_pred_ridge):.4f} (Used in JS)")
print(f"  MAE (GB):              {mean_absolute_error(y_test, y_pred_gb):.2f} cal")

# ======================================================================
# MODEL 2: WORKOUT TYPE CLASSIFIER
# ======================================================================
print("\n" + "="*70)
print("MODEL 2: WORKOUT TYPE CLASSIFIER")
print("="*70)

wt_features = [
    'Age', 'Gender_enc', 'Weight (kg)', 'Height (m)', 'BMI_clean', 'Fat_Percentage',
    'Experience_enc', 'Workout_Frequency (days/week)', 'Resting_BPM', 'Avg_BPM', 'Max_BPM',
    'Session_Duration (hours)', 'Calories_Burned', 'duration_x_avgbpm', 'duration_x_weight',
    'duration_x_maxbpm', 'hr_reserve', 'hr_ratio', 'lean_mass', 'fat_mass', 'bmi_x_fat',
    'bmi_x_duration', 'weight_x_avgbpm', 'age_x_duration', 'Water_Intake (liters)',
    'Current_Weight_kg', 'Goal_Weight_kg', 'Waist_cm', 'Neck_cm', 'Arm_cm', 'Thigh_cm',
    'weight_goal_diff', 'waist_to_height'
]

X_train2 = train_df[wt_features].fillna(train_df[wt_features].median())
X_test2 = test_df[wt_features].fillna(train_df[wt_features].median())
y_train2 = train_df['Workout_Type_enc']
y_test2 = test_df['Workout_Type_enc']

clf = GradientBoostingClassifier(n_estimators=100, max_depth=5, random_state=42)
clf.fit(X_train2, y_train2)
y_pred2 = clf.predict(X_test2)

print(f"  Accuracy:              {accuracy_score(y_test2, y_pred2):.4f} ({accuracy_score(y_test2, y_pred2)*100:.2f}%)")
print(f"  F1 Score (weighted):   {f1_score(y_test2, y_pred2, average='weighted'):.4f}")
print("\n--- Classification Report ---")
print(classification_report(y_test2, y_pred2, target_names=workout_classes))

# ======================================================================
# MODEL 3: NUTRITION MODELS
# ======================================================================
print("\n" + "="*70)
print("MODEL 3: NUTRITION MODELS")
print("="*70)

nut_features = [
    'Weight (kg)', 'Height (m)', 'Age', 'Gender_enc', 'BMI_clean',
    'Workout_Frequency (days/week)', 'Experience_enc', 'Fat_Percentage',
    'Physical exercise', 'Daily meals frequency', 'lean_mass', 'fat_mass',
    'weight_x_freq', 'bmi_x_experience', 'height_x_weight', 'age_x_weight',
    'lean_mass_x_freq', 'waist_to_height', 'Current_Weight_kg', 'Goal_Weight_kg',
    'Waist_cm', 'Neck_cm', 'Arm_cm', 'Thigh_cm', 'weight_goal_diff',
    'Resting_BPM', 'Water_Intake (liters)', 'Session_Duration (hours)', 'Calories_Burned'
]

targets = ['Calories', 'Proteins', 'Carbs', 'Fats']
for target in targets:
    X_nut = train_df[nut_features].fillna(train_df[nut_features].median())
    y_nut = train_df[target].fillna(train_df[target].median())
    X_test_nut = test_df[nut_features].fillna(train_df[nut_features].median())
    y_test_nut = test_df[target].fillna(test_df[target].median())

    from sklearn.ensemble import RandomForestRegressor
    model = RandomForestRegressor(n_estimators=100, max_depth=10, random_state=42)
    model.fit(X_nut, y_nut)
    y_pred_nut = model.predict(X_test_nut)
    print(f"  {target:10s} -> R2: {r2_score(y_test_nut, y_pred_nut):.4f} | MAE: {mean_absolute_error(y_test_nut, y_pred_nut):.2f}")

print("\n" + "="*70)
print("EVALUATION COMPLETE")
print("="*70)

