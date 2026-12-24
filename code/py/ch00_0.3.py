import pandas as pd
o = pd.read_csv("DBA710_Online_Orders_raw.csv", dtype=str, keep_default_na=False)
full = {"MINNESOTA": "MN", "WISCONSIN": "WI", "IOWA": "IA", "NORTH DAKOTA": "ND",
        "SOUTH DAKOTA": "SD", "ILLINOIS": "IL", "MICHIGAN": "MI", "NEBRASKA": "NE"}
o["state"] = o["state"].str.strip().str.upper().replace(full)      # trim, one case, names to codes
o["channel"] = o["channel"].str.strip().str.lower().map(
    {"web": "Web", "app": "App", "mobile app": "App", "store": "Store", "in-store": "Store"})
o["category"] = o["category"].str.strip()
o["customer_id"] = o["customer_id"].str.strip().str.upper()
for v in ["state", "channel", "category"]:
    print(o[v].value_counts(dropna=False))
