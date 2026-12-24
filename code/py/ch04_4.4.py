import pandas as pd, numpy as np
from scipy import stats
from statsmodels.stats.proportion import proportions_ztest, confint_proportions_2indep
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
b = stats.binomtest(int(d["left_company"].sum()), len(d), p=0.15)
print(b, b.proportion_ci())
tab = d["exit_reason"].value_counts()
gof = stats.chisquare(tab); print(tab, gof)
print("Cohen's w", np.sqrt(gof.statistic / tab.sum()))
t2 = pd.crosstab(d["promoted"], d["left_company"])
print((100 * pd.crosstab(d["promoted"], d["left_company"], normalize="index")).round(1))
count, nobs = t2[1].values, t2.sum(axis=1).values
print(proportions_ztest(count, nobs))                       # difference in proportions
print(confint_proportions_2indep(count[1], nobs[1], count[0], nobs[0]))
print("relative risk", (count[1] / nobs[1]) / (count[0] / nobs[0]))
