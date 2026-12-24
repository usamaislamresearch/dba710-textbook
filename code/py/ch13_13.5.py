import pandas as pd, statsmodels.formula.api as smf
s = pd.read_csv("DBA710_Store_Sales.csv")
print(s.groupby("store_size")[["ad_spend", "sales"]].mean().round(2))   # the confounder's two links
unadj = smf.ols("sales ~ ad_spend", s).fit()
adj = smf.ols("sales ~ ad_spend + C(store_size, Treatment('Small'))", s).fit()
for name, m in (("unadjusted", unadj), ("adjusted", adj)):
    print(name, round(m.params["ad_spend"], 2), m.conf_int().loc["ad_spend"].round(2).tolist(), "R2", round(m.rsquared, 3))
print("change", round((unadj.params["ad_spend"] - adj.params["ad_spend"]) / unadj.params["ad_spend"], 3))
for size, g in s.groupby("store_size"):                                   # stratified slopes
    print(size, round(smf.ols("sales ~ ad_spend", g).fit().params["ad_spend"], 2))
# Store-clustered standard error: allows for the 24 months from each store
cl = smf.ols("sales ~ ad_spend + C(store_size)", s).fit(
    cov_type="cluster", cov_kwds={"groups": s["store_id"].astype("category").cat.codes})
print("clustered SE", round(cl.bse["ad_spend"], 2))
