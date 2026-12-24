import pandas as pd, matplotlib.pyplot as plt
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
ax = d.boxplot(column="job_sat_mean", by="remote_status")
ax.set_ylim(1, 5); ax.set_title("Job satisfaction by work arrangement"); plt.suptitle("")
plt.savefig("satisfaction_by_arrangement.svg")    # SVG stays sharp on slides
