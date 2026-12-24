import pandas as pd, pingouin as pg, statsmodels.formula.api as smf, statsmodels.api as sm
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
s = d[d["salary"] < 200000]
print(pg.ancova(s, dv="salary", covar="tenure_years", between="department"))   # with partial eta2
m = smf.ols("salary ~ C(department) + tenure_years", s).fit()
grid = pd.DataFrame({"department": sorted(s["department"].unique()),
                     "tenure_years": s["tenure_years"].mean()})
print(grid.assign(adjusted_mean=m.predict(grid).round(0)))                    # marginal means
mi = smf.ols("salary ~ C(department, Sum) * tenure_years", s).fit()
print(sm.stats.anova_lm(mi, typ=3))                                           # equal-slopes check
