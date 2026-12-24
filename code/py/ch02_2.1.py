import pandas as pd
d = pd.read_csv("DBA710_Employee_Survey.csv")
v = ["salary", "engagement_mean", "absences"]
print(pd.DataFrame({"mean": d[v].mean(), "median": d[v].median(), "mode": d[v].mode().iloc[0]}))
