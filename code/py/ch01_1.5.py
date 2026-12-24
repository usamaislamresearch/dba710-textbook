import pandas as pd, matplotlib.pyplot as plt
d = pd.read_csv("DBA710_Employee_Survey.csv")
pm = d["absences"].value_counts(normalize=True).sort_index()   # probability mass
print((100 * pm).round(1))
pm.plot.bar(title="Absences"); plt.show()
print(d["salary"].between(50000, 59999.99).sum() / d["salary"].notna().sum())
