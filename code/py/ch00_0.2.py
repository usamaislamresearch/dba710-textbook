import pandas as pd
o = pd.read_csv("DBA710_Online_Orders_raw.csv", dtype=str, keep_default_na=False)
print(o.duplicated().sum())                                  # exact duplicate rows
print(o[o["order_id"].duplicated(keep=False)].sort_values("order_id")[["order_id", "order_date", "quantity"]])
o = o.drop_duplicates()                                      # keep the first copy
print(len(o), o["order_id"].is_unique)                       # 300 rows, IDs now unique
