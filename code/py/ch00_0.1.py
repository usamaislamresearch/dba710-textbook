import pandas as pd
o = pd.read_csv("DBA710_Online_Orders_raw.csv", dtype=str, keep_default_na=False)
print(o.shape)                       # 308 rows, 10 columns
o.info()                             # every column is text ("object"): a first warning sign
print(o[["state", "channel", "category"]].nunique())
print(o["channel"].value_counts())   # spelling variants of the same three channels
print(o[["unit_price", "order_date"]].head(10))
