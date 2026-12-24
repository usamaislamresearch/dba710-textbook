import pandas as pd, numpy as np, matplotlib.pyplot as plt, statsmodels.formula.api as smf
p = pd.read_csv("DBA710_Practice_Set.csv")
m = smf.ols("performance_score ~ training_hours", p).fit()
print(m.summary())                                   # intercept, slope, R², F, CIs
print("SE of estimate", np.sqrt(m.mse_resid))
plt.scatter(p.training_hours, p.performance_score, s=10)
plt.plot(p.training_hours, m.fittedvalues, color="k"); plt.show()
