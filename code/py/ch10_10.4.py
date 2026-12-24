import pandas as pd, pingouin as pg
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
print(d.groupby("department")["training_hours"].median())
kw = pg.kruskal(d, dv="training_hours", between="department"); print(kw)
n = d["training_hours"].notna().sum()
print("epsilon2", kw["H"].iloc[0] / ((n**2 - 1) / (n + 1)))
print(pg.pairwise_tests(d, dv="training_hours", between="department", parametric=False, padjust="holm"))
