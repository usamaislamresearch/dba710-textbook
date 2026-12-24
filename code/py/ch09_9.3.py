import pandas as pd, matplotlib.pyplot as plt, statsmodels.formula.api as smf, statsmodels.api as sm
from scipy import stats
from statsmodels.stats.outliers_influence import variance_inflation_factor
from statsmodels.stats.stattools import durbin_watson
p = pd.read_csv("DBA710_Practice_Set.csv")
m = smf.ols("performance_score ~ tenure_years + C(remote_status) + training_hours + self_efficacy", p).fit()
X = m.model.exog
print({n: round(variance_inflation_factor(X, i), 2) for i, n in enumerate(m.model.exog_names) if i})
cd = m.get_influence().cooks_distance[0]; print("max Cook's", cd.max().round(3))
print(stats.shapiro(m.resid)); print("Durbin-Watson", durbin_watson(m.resid))
plt.scatter(m.fittedvalues, m.resid, s=10); plt.axhline(0); plt.show()
sm.qqplot(m.resid, line="s"); plt.show()
