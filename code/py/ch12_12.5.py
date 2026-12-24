import pandas as pd, matplotlib.pyplot as plt
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
v = ["job_sat_mean", "engagement_mean", "training_hours", "salary", "tenure_years"]
x = d[["left_company"] + v].dropna(); x = x[x["salary"] < 200000]
z = StandardScaler().fit_transform(x[v])                   # standardize first
wss = [KMeans(k, n_init=50, random_state=710).fit(z).inertia_ for k in range(1, 9)]
plt.plot(range(1, 9), wss, "o-"); plt.xlabel("k"); plt.show()   # elbow
km = KMeans(3, n_init=50, random_state=710).fit(z)
x["cluster"] = km.labels_
print(x.groupby("cluster")[v + ["left_company"]].mean().round(2))   # profiles and turnover
print(x["cluster"].value_counts(), "silhouette", round(silhouette_score(z, km.labels_), 3))
# Cluster numbers are arbitrary: match them to the book's clusters by their profiles
