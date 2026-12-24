import pandas as pd, pingouin as pg
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
s = d[d["salary"] < 200000]
print(s.groupby("department")["salary"].agg(["count", "mean", "std"]).round(0))
print(pg.homoscedasticity(s, dv="salary", group="department"))   # Levene
print(pg.anova(s, dv="salary", between="department", detailed=True))   # Fisher's, with eta2
print(pg.welch_anova(s, dv="salary", between="department"))
print(pg.pairwise_tukey(s, dv="salary", between="department"))
s.boxplot(column="salary", by="department", rot=45)
