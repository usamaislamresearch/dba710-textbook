import pandas as pd, numpy as np, matplotlib.pyplot as plt
from scipy import stats
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
for v in ["engagement_mean", "salary", "tenure_years"]:
    x = d[v].dropna()
    print(v, "skew", round(stats.skew(x), 2), "kurtosis", round(stats.kurtosis(x), 2),
          "Shapiro p", round(stats.shapiro(x).pvalue, 4))
stats.probplot(d["salary"].dropna(), plot=plt); plt.show()                # Q-Q plot
ln = np.log(d["salary"].dropna())
print("ln salary skew", round(stats.skew(ln), 2), "Shapiro p", round(stats.shapiro(ln).pvalue, 4))
