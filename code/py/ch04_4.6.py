import pandas as pd
from statsmodels.stats.contingency_tables import mcnemar
p = pd.read_csv("DBA710_Practice_Set.csv")
tab = pd.crosstab(p["recommend_before"], p["recommend_after"])
print(tab)
print((100 * pd.crosstab(p["recommend_before"], p["recommend_after"], normalize="index")).round(1))
print(mcnemar(tab.values, exact=False, correction=False))
