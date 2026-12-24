import pandas as pd, numpy as np, statsmodels.formula.api as smf
from statsmodels.miscmodels.ordinal_model import OrderedModel
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
x = d[["performance_rating", "training_hours", "engagement_mean"]].dropna()
o = OrderedModel(x["performance_rating"], x[["training_hours", "engagement_mean"]],
                 distr="logit").fit(method="bfgs", disp=0)
print(o.summary())                                            # coefficients and thresholds
print(np.exp(o.params[:2]), np.exp(o.conf_int().iloc[:2]))    # odds ratios
lv = d[d["left_company"] == 1].copy()
lv["reason"] = pd.Categorical(lv["exit_reason"], categories=["Manager", "Pay", "Relocation"]).codes
mn = smf.mnlogit("reason ~ job_sat_mean + tenure_years", lv).fit(disp=0)
print(mn.summary()); print(np.exp(mn.params))                 # 1 = Pay, 2 = Relocation vs Manager
