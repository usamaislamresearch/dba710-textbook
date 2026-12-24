# The whole cleaning script: raw file in, clean file and log out
import pandas as pd, numpy as np
o = pd.read_csv("DBA710_Online_Orders_raw.csv", dtype=str, keep_default_na=False)
log = [f"Read {len(o)} rows"]
o = o.drop_duplicates(); log.append(f"Removed duplicates: {len(o)} rows left")
full = {"MINNESOTA": "MN", "WISCONSIN": "WI", "IOWA": "IA", "NORTH DAKOTA": "ND",
        "SOUTH DAKOTA": "SD", "ILLINOIS": "IL", "MICHIGAN": "MI", "NEBRASKA": "NE"}
o["state"] = o["state"].str.strip().str.upper().replace(full)
o["channel"] = o["channel"].str.strip().str.lower().map(
    {"web": "Web", "app": "App", "mobile app": "App", "store": "Store", "in-store": "Store"})
o["category"] = o["category"].str.strip(); o["customer_id"] = o["customer_id"].str.strip().str.upper()
log.append("Standardized state, channel, category and customer_id")
o["order_date"] = pd.to_datetime(o["order_date"], format="mixed")
o["unit_price"] = o["unit_price"].str.replace(r"[$, ]|USD", "", regex=True).astype(float)
pct = o["discount"].str.contains("%")
o["discount"] = o["discount"].str.rstrip("%").astype(float) / np.where(pct, 100, 1)
q = pd.to_numeric(o["quantity"].replace({"two": "2"}).str.replace(" units", "")).abs()
q[q == 500] = 5; o["quantity"] = q
log.append("Converted dates, prices, discounts and quantities; fixed 3 negative and 1 x100 quantity")
o["rating"] = pd.to_numeric(o["rating"].replace(["", "N/A", "-", "unknown"], np.nan))
o.loc[~o["rating"].isin([1, 2, 3, 4, 5]), "rating"] = np.nan
log.append(f"Rating: missing codes and 2 impossible values set to missing ({o['rating'].isna().sum()} missing)")
o["order_total"] = (o["quantity"] * o["unit_price"] * (1 - o["discount"])).round(2)
assert o["order_id"].is_unique and (o["quantity"] >= 1).all()
o.to_csv("Online_Orders_clean_mine.csv", index=False)
open("cleaning_log.txt", "w").write("\n".join(log)); print("\n".join(log))
