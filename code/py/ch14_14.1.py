import pandas as pd, numpy as np, matplotlib.pyplot as plt, seaborn as sns
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
ax = sns.violinplot(x="remote_status", y="job_sat_mean", data=d, inner=None, color=".9")
sns.stripplot(x="remote_status", y="job_sat_mean", data=d, size=2, ax=ax); ax.set_ylim(1, 5); plt.show()
sns.regplot(x="job_sat_mean", y="engagement_mean", data=d); plt.show()
st = d.groupby("store_id")["left_company"].agg(["size", "mean"])     # funnel plot
p0 = d["left_company"].mean(); n = np.arange(1, 16); lim = 1.96 * np.sqrt(p0 * (1 - p0) / n)
plt.scatter(st["size"], st["mean"]); plt.axhline(p0)
plt.plot(n, p0 + lim, "--"); plt.plot(n, np.clip(p0 - lim, 0, None), "--")
plt.xlabel("Employees surveyed"); plt.ylabel("Turnover rate"); plt.show()
print(st[st["mean"] > p0 + 1.96 * np.sqrt(p0 * (1 - p0) / st["size"])])   # outside the limit
