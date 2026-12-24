import pandas as pd, statsmodels.formula.api as smf
from scipy import stats
from statsmodels.robust.scale import Huber
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
a = d.dropna(subset=["salary"])
print("mean", a.salary.mean(), "median", a.salary.median(),
      "trimmed20", stats.trim_mean(a.salary, 0.2), "Huber M", Huber()(a.salary.values)[0])
print(smf.ols("salary ~ tenure_years", a).fit().summary().tables[1])                   # ordinary SE
print(smf.ols("salary ~ tenure_years", a).fit(cov_type="HC3").summary().tables[1])     # robust SE
print(smf.ols("salary ~ tenure_years", a[a.salary < 200000]).fit().summary().tables[1])  # without executives
