import pandas as pd, pingouin as pg
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
x = d["training_hours"].dropna()
print(pg.ttest(x, 20))                                       # t, CI, Cohen's d
print(pg.wilcoxon(x - 20)); print(pg.normality(x))
a = d.loc[d["promoted"] == 1, "engagement_mean"]; b = d.loc[d["promoted"] == 0, "engagement_mean"]
print(pg.ttest(a, b, correction=True))                       # Welch's t
print(pg.mwu(a, b)); print(pg.homoscedasticity(d, dv="engagement_mean", group="promoted"))
p = pd.read_csv("DBA710_Practice_Set.csv")
print(pg.ttest(p["satisfaction_after"], p["satisfaction_before"], paired=True))
print(pg.wilcoxon(p["satisfaction_after"], p["satisfaction_before"]))
# Did the change differ between hybrid and on-site employees?
from scipy import stats
change = p["satisfaction_after"] - p["satisfaction_before"]
hy, on = change[p["remote_status"] == "Hybrid"], change[p["remote_status"] == "On-site"]
print(round(hy.mean(), 2), round(on.mean(), 2), "p =", round(stats.ttest_ind(hy, on, equal_var=False).pvalue, 2))
