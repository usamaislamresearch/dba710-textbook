import pandas as pd
from scipy import stats
p = pd.read_csv("DBA710_Practice_Set.csv")
print(stats.ttest_1samp(p["training_hours"], 20))                        # two-tailed
print(stats.ttest_1samp(p["training_hours"], 20, alternative="less"))   # one-tailed
