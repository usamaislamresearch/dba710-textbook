import pandas as pd, matplotlib.pyplot as plt
d = pd.read_csv("DBA710_Employee_Survey.csv")
v = ["salary", "engagement_mean", "absences"]
desc = d[v].describe().T
desc["var"] = d[v].var(); desc["range"] = desc["max"] - desc["min"]
desc["IQR"] = desc["75%"] - desc["25%"]
print(desc.round(2))
print(d["salary"].quantile([.1, .2, .3, .4, .5, .6, .7, .8, .9]))   # deciles
print(d.groupby("department")["salary"].describe().round(0))        # by department
d.boxplot(column="salary", by="department", rot=45); plt.show()
