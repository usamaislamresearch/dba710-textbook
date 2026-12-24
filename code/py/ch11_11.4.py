import pandas as pd, numpy as np, statsmodels.formula.api as smf, statsmodels.api as sm
s = pd.read_csv("DBA710_Store_Sales.csv")
print(s["returns_per_week"].agg(["mean", "var"]))
f = "returns_per_week ~ foot_traffic + promotion + C(store_size)"
pm = smf.glm(f, s, family=sm.families.Poisson()).fit()
print("dispersion", pm.pearson_chi2 / pm.df_resid, "AIC", pm.aic)
nb = smf.negativebinomial(f, s).fit(disp=0)
print("NB AIC", nb.aic)
print(np.exp(pd.concat([nb.params, nb.conf_int()], axis=1)).round(3))   # rate ratios (ignore the alpha row)
