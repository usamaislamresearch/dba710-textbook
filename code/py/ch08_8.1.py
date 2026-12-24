import pandas as pd, pingouin as pg, statsmodels.formula.api as smf
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
print(pg.ttest(d.loc[d.promoted == 1, "engagement_mean"],
               d.loc[d.promoted == 0, "engagement_mean"], correction=False))   # Student's t
m = smf.ols("engagement_mean ~ C(promoted)", d).fit()                         # same as regression
print(m.summary().tables[1])
