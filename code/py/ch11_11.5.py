import pandas as pd, numpy as np
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
x = d[["left_company", "job_sat_mean", "engagement_mean", "training_hours"]].dropna()
X, y = x.iloc[:, 1:], x["left_company"]
lda = LinearDiscriminantAnalysis().fit(X, y)
print(x.groupby("left_company").mean().round(2))                 # group means
f = lda.transform(X)[:, 0]
print({c: round(np.corrcoef(f, X[c])[0, 1], 2) for c in X})       # structure coefficients
pred = lda.predict(X)
print(pd.crosstab(pred, y, rownames=["predicted"], colnames=["actual"]), (pred == y).mean())
