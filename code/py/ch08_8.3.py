import pandas as pd, numpy as np, statsmodels.formula.api as smf, statsmodels.api as sm
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
m = smf.logit("left_company ~ job_sat_mean", d).fit()
print(np.exp(pd.concat([m.params, m.conf_int()], axis=1)))         # odds ratios
s = pd.read_csv("DBA710_Store_Sales.csv")
p = smf.glm("returns_per_week ~ C(promotion)", s, family=sm.families.Poisson()).fit()
print(np.exp(pd.concat([p.params, p.conf_int()], axis=1)))         # rate ratios
# Store-clustered interval: allows for the 24 months from each store
pc = smf.glm("returns_per_week ~ C(promotion)", s, family=sm.families.Poisson()).fit(
    cov_type="cluster", cov_kwds={"groups": s["store_id"].astype("category").cat.codes})
print(np.exp(pc.conf_int().iloc[1]).round(2).tolist())
