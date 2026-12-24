import pandas as pd, numpy as np
d = pd.read_csv("DBA710_Employee_Survey.csv")
print(d["department"].value_counts())
d["department_clean"] = d["department"].replace(
    {"sales": "Sales", "Opperations": "Operations", "Mktg": "Marketing"})
print(d["department_clean"].value_counts())
d["training_hours"] = d["training_hours"].replace(999, np.nan)    # 999 = missing
print(d.loc[d["employee_id"].duplicated(), "employee_id"])         # the duplicate
d = d.drop_duplicates("employee_id")
print(len(d))
d.to_csv("Employee_Survey_clean_mine.csv", index=False)
