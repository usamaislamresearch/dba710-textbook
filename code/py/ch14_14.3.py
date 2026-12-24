import pandas as pd
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
print(d.groupby("department")[["job_sat_mean", "engagement_mean"]].mean().round(2))
m = d.isna().sum(); print(m[m > 0])              # missing values per variable
