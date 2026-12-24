import pandas as pd, numpy as np
from statsmodels.multivariate.factor import Factor
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
d["JS3r"] = 6 - d["JS3"]
items = ["JS1", "JS2", "JS3r", "JS4", "JS5"] + [f"EN{i}" for i in range(1, 7)] + [f"OC{i}" for i in range(1, 5)]
x = d[items].dropna()
r = Factor(x, n_factor=3, method="ml").fit(); r.rotate("oblimin")
scores = pd.DataFrame(np.real(r.factor_scoring(method="regression")), index=x.index)
print(scores.head())                                                     # factor scores
d["oc_mean"] = d[[f"OC{i}" for i in range(1, 5)]].mean(axis=1)          # item-mean score
