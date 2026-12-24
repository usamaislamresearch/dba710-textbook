import pandas as pd, matplotlib.pyplot as plt, statsmodels.formula.api as smf
from sklearn.metrics import roc_auc_score, roc_curve
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
m = smf.logit("left_company ~ job_sat_mean + engagement_mean + tenure_years + C(remote_status)", d).fit(disp=0)
prob, y = m.predict(), m.model.endog
for cut in (0.5, 0.3, 0.2):
    pred = (prob > cut).astype(int)
    print(cut, "accuracy", round((pred == y).mean(), 3), "sensitivity", round(pred[y == 1].mean(), 3),
          "specificity", round(1 - pred[y == 0].mean(), 3))
print(pd.crosstab(prob > 0.2, y, rownames=["predicted"], colnames=["actual"]))
print("AUC", roc_auc_score(y, prob))
fpr, tpr, _ = roc_curve(y, prob); plt.plot(fpr, tpr); plt.plot([0, 1], [0, 1], "--"); plt.show()
