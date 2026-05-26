import pandas as pd
import numpy as np

df = pd.read_csv('Final_data_with_synthetic_body_metrics.csv')

print('ALL COLUMNS:')
for i, c in enumerate(df.columns):
    print(f'  {i}: {c}')

print()
print('CATEGORICAL COLS:')
for c in df.select_dtypes(include='object').columns:
    print(f'  {c}: {df[c].nunique()} unique -> {df[c].value_counts().head(6).to_dict()}')

print()
print('=== CORRELATION WITH Calories_Burned (top 20) ===')
df_num = df.select_dtypes(include=[np.number])
corr = df_num.corrwith(df_num['Calories_Burned']).abs().sort_values(ascending=False)
for name, val in corr.head(20).items():
    print(f'  {name:40s} {val:.4f}')

print()
print('=== CORRELATION WITH Workout_Type (encoded) ===')
from sklearn.preprocessing import LabelEncoder
le = LabelEncoder()
df['Workout_Type_enc'] = le.fit_transform(df['Workout_Type'])
corr2 = df_num.corrwith(df['Workout_Type_enc']).abs().sort_values(ascending=False)
for name, val in corr2.head(20).items():
    print(f'  {name:40s} {val:.4f}')

print()
print('=== FEATURE IMPORTANCE CHECK (all numeric) ===')
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.model_selection import train_test_split

# Prepare all numeric features for workout classification
all_num_cols = [c for c in df.select_dtypes(include=[np.number]).columns 
                if c != 'Workout_Type_enc']
X = df[all_num_cols].fillna(df[all_num_cols].median())
y = df['Workout_Type_enc']

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)
gb = GradientBoostingClassifier(n_estimators=100, max_depth=5, random_state=42)
gb.fit(X_tr, y_tr)
acc = gb.score(X_te, y_te)
print(f'  GradientBoosting accuracy with ALL features: {acc:.4f}')

imp = pd.Series(gb.feature_importances_, index=all_num_cols).sort_values(ascending=False)
print('  Top 15 important features:')
for name, val in imp.head(15).items():
    print(f'    {name:40s} {val:.4f}')

print()
print('=== CALORIES BURNED: GradientBoosting potential ===')
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.metrics import r2_score

cal_all_cols = [c for c in df.select_dtypes(include=[np.number]).columns 
                if c not in ['Calories_Burned', 'Workout_Type_enc']]
Xc = df[cal_all_cols].fillna(df[cal_all_cols].median())
yc = df['Calories_Burned']

Xc_tr, Xc_te, yc_tr, yc_te = train_test_split(Xc, yc, test_size=0.2, random_state=42)
gbr = GradientBoostingRegressor(n_estimators=200, max_depth=5, random_state=42)
gbr.fit(Xc_tr, yc_tr)
r2 = r2_score(yc_te, gbr.predict(Xc_te))
print(f'  GradientBoosting R2 with ALL features: {r2:.4f}')

imp2 = pd.Series(gbr.feature_importances_, index=cal_all_cols).sort_values(ascending=False)
print('  Top 15 important features:')
for name, val in imp2.head(15).items():
    print(f'    {name:40s} {val:.4f}')
