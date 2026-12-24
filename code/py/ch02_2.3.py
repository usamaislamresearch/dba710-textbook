import pandas as pd
from scipy import stats
d = pd.read_csv("DBA710_Employee_Survey.csv")
for v in ["engagement_mean", "salary", "absences"]:
    x = d[v].dropna(); se = stats.sem(x)
    lo, hi = stats.t.interval(0.95, len(x) - 1, loc=x.mean(), scale=se)
    print(f"{v}: mean {x.mean():.2f}, SE {se:.2f}, 95% CI [{lo:.2f}, {hi:.2f}]")
