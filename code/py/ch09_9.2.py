import pandas as pd, statsmodels.formula.api as smf
p = pd.read_csv("DBA710_Practice_Set.csv")
f = "performance_score ~ tenure_years + C(remote_status, Treatment('On-site')) + training_hours + self_efficacy"
m = smf.ols(f, p).fit()
print(m.summary())
num = ["performance_score", "tenure_years", "training_hours", "self_efficacy"]
ps = p.copy(); ps[num] = (ps[num] - ps[num].mean()) / ps[num].std()
print(smf.ols(f, ps).fit().params.round(3))          # standardized coefficients (beta)
