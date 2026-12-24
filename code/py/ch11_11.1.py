import pandas as pd, numpy as np, statsmodels.formula.api as smf
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
f = "left_company ~ job_sat_mean + engagement_mean + tenure_years + C(remote_status, Treatment('On-site'))"
m = smf.logit(f, d).fit()
print(m.summary())
print(np.exp(pd.concat([m.params, m.conf_int()], axis=1)).round(2))   # odds ratios
print("LR chi2", round(m.llr, 2), "p", m.llr_pvalue, "McFadden R2", round(m.prsquared, 3))
new = pd.DataFrame({"job_sat_mean": [2.5, 3.5, 4.5], "engagement_mean": d.engagement_mean.mean(),
                    "tenure_years": d.tenure_years.mean(), "remote_status": "On-site"})
print(m.predict(new))                                                 # predicted probabilities
