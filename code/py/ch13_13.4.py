import pandas as pd, pingouin as pg
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
h, o = d.loc[d.remote_status == "Hybrid", "engagement_mean"], d.loc[d.remote_status == "On-site", "engagement_mean"]
t = pg.ttest(h, o, correction=False); print(t)          # includes BF10 (Cauchy prior r = .707)
bf10 = float(t["BF10"].iloc[0]); print("BF10", bf10, "BF01", 1 / bf10)
p = pd.read_csv("DBA710_Practice_Set.csv")
print(pg.ttest(p.satisfaction_after, p.satisfaction_before, paired=True)[["T", "p_val", "BF10"]])
