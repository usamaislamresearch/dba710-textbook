import pandas as pd, numpy as np, statsmodels.formula.api as smf
from statsmodels.stats.anova import anova_lm
p = pd.read_csv("DBA710_Practice_Set.csv")
m1 = smf.ols("performance_score ~ tenure_years + C(remote_status)", p).fit()
m2 = smf.ols("performance_score ~ tenure_years + C(remote_status) + training_hours + self_efficacy", p).fit()
print(anova_lm(m1, m2))                               # Delta R² F test
for m in (m1, m2):
    print(f"R2 {m.rsquared:.3f}  AIC {m.aic:.1f}  BIC {m.bic:.1f}  RMSE {np.sqrt(np.mean(m.resid**2)):.2f}")
