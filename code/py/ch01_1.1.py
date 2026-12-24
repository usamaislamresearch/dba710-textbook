import pandas as pd
d = pd.read_csv("DBA710_Employee_Survey.csv")
print(d.shape)                         # rows (employees) and columns (variables)
print(d[["employee_id", "JS1", "JS2", "JS3", "JS4", "JS5", "job_sat_mean"]].head())
notes = {"JS3": "Reverse-worded: I often think about quitting"}   # keep variable notes
