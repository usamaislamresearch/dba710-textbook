import pandas as pd, semopy
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
d["JS3r"] = 6 - d["JS3"]
three = """JS =~ JS1 + JS2 + JS3r + JS4 + JS5
EN =~ EN1 + EN2 + EN3 + EN4 + EN5 + EN6
OC =~ OC1 + OC2 + OC3 + OC4"""
items = ["JS1", "JS2", "JS3r", "JS4", "JS5"] + [f"EN{i}" for i in range(1, 7)] + [f"OC{i}" for i in range(1, 5)]
one = "G =~ " + " + ".join(items)
x = d.dropna(subset=items)
for desc in (three, one):
    m = semopy.Model(desc); m.fit(x)
    print(semopy.calc_stats(m)[["chi2", "DoF", "chi2 p-value", "CFI", "TLI", "RMSEA", "AIC"]].T)
m = semopy.Model(three); m.fit(x)
est = m.inspect(std_est=True); print(est[est["op"] == "~"][["lval", "rval", "Est. Std"]])
# semopy drops incomplete rows (n = 392); jamovi and lavaan use FIML with all 400
