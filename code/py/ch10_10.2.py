import pandas as pd, statsmodels.formula.api as smf, statsmodels.api as sm
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
s = d[d["salary"] < 200000].copy()
s["degree"] = s["education"].isin(["Bachelor", "Master", "Doctorate"]).map({True: "Degree", False: "No degree"})
m = smf.ols("salary ~ C(department, Sum) * C(degree, Sum)", s).fit()
a = sm.stats.anova_lm(m, typ=3)
a["partial_eta2"] = a["sum_sq"] / (a["sum_sq"] + a.loc["Residual", "sum_sq"])
print(a)
s.groupby(["department", "degree"])["salary"].mean().unstack().plot(marker="o")
