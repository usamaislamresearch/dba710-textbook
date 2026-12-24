import pandas as pd, statsmodels.formula.api as smf
s = pd.read_csv("DBA710_Store_Sales.csv")
m0 = smf.mixedlm("sales ~ 1", s, groups=s["store_id"]).fit()
tau = m0.cov_re.iloc[0, 0]; print("ICC", tau / (tau + m0.scale))
mm = smf.mixedlm("sales ~ ad_spend + promotion + foot_traffic", s, groups=s["store_id"]).fit()
print(mm.summary())
print(smf.ols("sales ~ ad_spend + promotion + foot_traffic", s).fit().summary().tables[1])  # ignores stores
# Total promotion effect: leave out foot traffic, which promotions raise
print(smf.mixedlm("sales ~ ad_spend + promotion", s, groups=s["store_id"]).fit().params.round(2))
