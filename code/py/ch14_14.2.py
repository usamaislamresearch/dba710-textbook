import pandas as pd
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
d["group"] = pd.Categorical(d["remote_status"], ["On-site", "Hybrid", "Remote"])
d["woman"] = d["gender"] == "Woman"
d["degree"] = d["education"].isin(["Bachelor", "Master", "Doctorate"])
msd = lambda x: f"{x.mean():.2f} ({x.std():.2f})"
mdn = lambda x: f"{x.median():,.0f} [{x.quantile(.25):,.0f}, {x.quantile(.75):,.0f}]"
pct = lambda x: f"{100 * x.mean():.1f}"
rows = {"Tenure, M (SD)": ("tenure_years", msd), "Training, M (SD)": ("training_hours", msd),
        "Salary, Mdn [IQR]": ("salary", mdn), "Job satisfaction, M (SD)": ("job_sat_mean", msd),
        "Engagement, M (SD)": ("engagement_mean", msd), "Women, %": ("woman", pct),
        "Bachelor's or higher, %": ("degree", pct), "Left, %": ("left_company", pct)}
table1 = pd.DataFrame({k: [f(d[v])] + [f(g[v]) for _, g in d.groupby("group", observed=True)]
                       for k, (v, f) in rows.items()}, index=["All", "On-site", "Hybrid", "Remote"]).T
print(table1)
