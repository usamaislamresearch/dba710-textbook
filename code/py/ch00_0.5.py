import pandas as pd, numpy as np
o = pd.read_csv("DBA710_Online_Orders_raw.csv", dtype=str, keep_default_na=False)
print(o["rating"].value_counts())                                    # spot the missing codes
o["rating"] = pd.to_numeric(o["rating"].replace(["", "N/A", "-", "unknown"], np.nan))
print(o.loc[o["rating"].notna() & ~o["rating"].isin([1, 2, 3, 4, 5]), ["order_id", "rating"]])
o.loc[~o["rating"].isin([1, 2, 3, 4, 5]), "rating"] = np.nan        # impossible -> missing
q = pd.to_numeric(o["quantity"], errors="coerce")
print(o.loc[(q < 1) | (q > 20), ["order_id", "quantity"]])            # rule: 1 to 20 items
q = q.abs(); q[q == 500] = 5                                         # sign typos; 500 meant 5
print(o["rating"].isna().sum())
