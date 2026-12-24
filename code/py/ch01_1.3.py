import pandas as pd, matplotlib.pyplot as plt
d = pd.read_csv("DBA710_Employee_Survey.csv")
for v in ["department", "remote_status", "education"]:
    t = d[v].value_counts()
    print(pd.DataFrame({"n": t, "percent": (100 * t / t.sum()).round(1)}))
    t.plot.bar(title=v); plt.tight_layout(); plt.show()
