import pandas as pd, matplotlib.pyplot as plt
d = pd.read_csv("DBA710_Employee_Survey.csv").drop_duplicates("employee_id")
q1, q3 = d["salary"].quantile([.25, .75]); iqr = q3 - q1
print(d.loc[(d["salary"] < q1 - 1.5 * iqr) | (d["salary"] > q3 + 1.5 * iqr), ["employee_id", "salary"]])
d[["salary"]].boxplot(); plt.show()
d["tenure_z"] = (d["tenure_years"] - d["tenure_years"].mean()) / d["tenure_years"].std()
print(d.loc[d["tenure_z"].abs() > 3, ["employee_id", "tenure_years", "tenure_z"]])
