import pandas as pd, pingouin as pg
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
d["left"] = d["left_company"].map({0: "Stayed", 1: "Left"})
tab = pd.crosstab(d["remote_status"], d["left"])
print(tab); print((100 * pd.crosstab(d["remote_status"], d["left"], normalize="index")).round(1))
expected, observed, st = pg.chi2_independence(d, x="remote_status", y="left", correction=False)
print(expected.round(1)); print(st.loc[st["test"] == "pearson"])     # chi2, p, Cramer's V
pd.crosstab(d["remote_status"], d["left"], normalize="index").plot.bar()
