import pandas as pd, numpy as np
o = pd.read_csv("DBA710_Online_Orders_raw.csv", dtype=str, keep_default_na=False)
o["order_date"] = pd.to_datetime(o["order_date"], format="mixed")          # three formats
o["unit_price"] = o["unit_price"].str.replace(r"[$, ]|USD", "", regex=True).astype(float)
pct = o["discount"].str.contains("%")                                      # "15%" vs 0.15
o["discount"] = o["discount"].str.rstrip("%").astype(float) / np.where(pct, 100, 1)
o["quantity"] = pd.to_numeric(o["quantity"].replace({"two": "2"}).str.replace(" units", ""))
print(o[["order_date", "unit_price", "discount", "quantity"]].describe())
