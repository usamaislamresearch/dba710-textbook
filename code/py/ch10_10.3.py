import pandas as pd, pingouin as pg
p = pd.read_csv("DBA710_Practice_Set.csv")
L = p.melt(id_vars=["employee_id", "remote_status"], value_vars=["sat_q1", "sat_q2", "sat_q3"],
           var_name="quarter", value_name="sat")
print(pg.mixed_anova(L, dv="sat", within="quarter", between="remote_status",
                     subject="employee_id", correction=True))   # includes sphericity correction
print(L.pivot_table(index="remote_status", columns="quarter", values="sat").round(2))
print(pg.friedman(L, dv="sat", within="quarter", subject="employee_id"))
# Simple effects: did satisfaction change within each group?
from statsmodels.stats.anova import AnovaRM
for name, g in L.groupby("remote_status"):
    print(name); print(AnovaRM(g, "sat", "employee_id", within=["quarter"]).fit().anova_table.round(4))
