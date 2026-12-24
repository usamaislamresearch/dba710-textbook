import pandas as pd, pingouin as pg, matplotlib.pyplot as plt, seaborn as sns
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
v = ["training_hours", "performance_rating", "engagement_mean",
     "job_sat_mean", "salary", "manager_rating"]
for m in ["pearson", "spearman", "kendall"]:
    print(m); print(d[v].corr(method=m).round(2))
print(pg.pairwise_corr(d[v], method="pearson").round(3))    # r, CI, p for every pair
sns.heatmap(d[v].corr(), annot=True, fmt=".2f", cmap="RdBu_r", vmin=-1, vmax=1); plt.show()
sns.regplot(x="training_hours", y="performance_rating", data=d, y_jitter=.15); plt.show()
