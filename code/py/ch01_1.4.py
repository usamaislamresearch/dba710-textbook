import pandas as pd, matplotlib.pyplot as plt
d = pd.read_csv("DBA710_Employee_Survey.csv")
d["training_hours"] = d["training_hours"].replace(999, float("nan"))  # 999 = missing
for v in ["salary", "tenure_years", "training_hours"]:
    x = d[v].dropna()
    ax = x.plot.hist(bins=30, density=True, alpha=.6, title=v)
    x.plot.kde(ax=ax); plt.show()
