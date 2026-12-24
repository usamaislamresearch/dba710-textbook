import pandas as pd, pingouin as pg
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
d["oc_mean"] = d[[f"OC{i}" for i in range(1, 5)]].mean(axis=1)
v = ["job_sat_mean", "engagement_mean", "oc_mean", "salary", "performance_rating", "left_company"]
print(d[v].corr().round(2))
print(pg.pairwise_corr(d[v])[["X", "Y", "r", "CI95", "p_unc"]])
d.boxplot(column="job_sat_mean", by="left_company")
