import pandas as pd, pingouin as pg
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
js = d[[f"JS{i}" for i in range(1, 6)]]
print(pg.cronbach_alpha(js))                         # before reversing JS3
js = js.assign(JS3=6 - js["JS3"])
print(pg.cronbach_alpha(js))                         # JS3 reversed
for c in js:                                         # alpha if item dropped, item-rest r
    rest = js.drop(columns=c)
    print(c, round(pg.cronbach_alpha(rest)[0], 3),
          round(js[c].corr(rest.mean(axis=1)), 3))
print(pg.cronbach_alpha(d[[f"EN{i}" for i in range(1, 7)]]))
print(pg.cronbach_alpha(d[[f"OC{i}" for i in range(1, 5)]]))
d["oc_mean"] = d[[f"OC{i}" for i in range(1, 5)]].mean(axis=1)
