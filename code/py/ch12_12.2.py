import pandas as pd, numpy as np, semopy
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
d["JS3r"] = 6 - d["JS3"]
desc = """JS =~ JS1 + JS2 + JS3r + JS4 + JS5
EN =~ EN1 + EN2 + EN3 + EN4 + EN5 + EN6
OC =~ OC1 + OC2 + OC3 + OC4"""
items = ["JS1", "JS2", "JS3r", "JS4", "JS5"] + [f"EN{i}" for i in range(1, 7)] + [f"OC{i}" for i in range(1, 5)]
m = semopy.Model(desc); m.fit(d.dropna(subset=items))
est = m.inspect(std_est=True)
lam = est[(est["op"] == "~") & est["rval"].isin(["JS", "EN", "OC"])]
for f, g in lam.groupby("rval"):
    l = g["Est. Std"].values
    print(f, "CR", round(l.sum()**2 / (l.sum()**2 + (1 - l**2).sum()), 2),
          "AVE", round((l**2).mean(), 2), "sqrtAVE", round(np.sqrt((l**2).mean()), 2))
cov = est[(est["op"] == "~~") & est["lval"].isin(["JS", "EN", "OC"]) & (est["lval"] != est["rval"])]
print(cov[["lval", "rval", "Est. Std"]])                     # factor correlations
