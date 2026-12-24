import pandas as pd, semopy
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
d["JS3r"] = 6 - d["JS3"]
desc = """JS =~ JS1 + JS2 + JS3r + JS4 + JS5
EN =~ EN1 + EN2 + EN3 + EN4 + EN5 + EN6
OC =~ OC1 + OC2 + OC3 + OC4
EN ~ JS
OC ~ EN + JS"""
items = ["JS1", "JS2", "JS3r", "JS4", "JS5"] + [f"EN{i}" for i in range(1, 7)] + [f"OC{i}" for i in range(1, 5)]
m = semopy.Model(desc); m.fit(d.dropna(subset=items))
print(semopy.calc_stats(m)[["chi2", "DoF", "CFI", "TLI", "RMSEA"]].T)
est = m.inspect(std_est=True)
print(est[(est["op"] == "~") & est["lval"].isin(["EN", "OC"]) & est["rval"].isin(["JS", "EN"])]
      [["lval", "rval", "Est. Std", "p-value"]])
# semopy.semplot(m, "sem.png") draws the path diagram (needs graphviz)
