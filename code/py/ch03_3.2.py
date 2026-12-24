import pandas as pd
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
v = ["salary", "training_hours", "JS2", "EN4", "tenure_years", "engagement_mean"]
print(pd.DataFrame({"N": d[v].notna().sum(), "missing": d[v].isna().sum()}))
d["salary_filled"] = d["salary"].fillna(d["salary"].median())   # only when very few are missing
