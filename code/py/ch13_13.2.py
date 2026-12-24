import pandas as pd, numpy as np
from scipy import stats
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
r = d.loc[d.remote_status == "Remote", "training_hours"].dropna().values
o = d.loc[d.remote_status == "On-site", "training_hours"].dropna().values
res = stats.bootstrap((r, o), lambda a, b: np.median(a) - np.median(b), n_resamples=5000,
                      method="BCa", random_state=710, vectorized=False)
print(np.median(r) - np.median(o), res.confidence_interval)
x = d[["job_sat_mean", "engagement_mean"]].dropna()
res = stats.bootstrap((x.job_sat_mean.values, x.engagement_mean.values),
                      lambda a, b: np.corrcoef(a, b)[0, 1], paired=True, n_resamples=5000,
                      method="percentile", random_state=710, vectorized=False)
print(res.confidence_interval)
