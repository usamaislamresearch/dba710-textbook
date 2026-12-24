import pandas as pd, numpy as np, matplotlib.pyplot as plt
from scipy import stats
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
x = d["engagement_mean"]
d["engagement_z"] = (x - x.mean()) / x.std()
print(d["engagement_z"].describe())
plt.hist(x, bins=25, density=True, alpha=.6)
g = np.linspace(x.min(), x.max(), 200); plt.plot(g, stats.norm.pdf(g, x.mean(), x.std())); plt.show()
print(stats.norm.cdf(1.5))      # share of a normal distribution below z = 1.5
