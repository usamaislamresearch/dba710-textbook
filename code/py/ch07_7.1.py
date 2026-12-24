import pandas as pd
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
d["JS3r"] = 6 - d["JS3"]
items = ["JS1", "JS2", "JS3r", "JS4", "JS5"] + [f"EN{i}" for i in range(1, 7)] + [f"OC{i}" for i in range(1, 5)]
pca = PCA().fit(StandardScaler().fit_transform(d[items].dropna()))
print(pca.explained_variance_ratio_.round(3))          # PCA, for comparison
