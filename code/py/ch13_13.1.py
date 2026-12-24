import pandas as pd, statsmodels.formula.api as smf
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
s = d[(d["salary"] < 200000) & d["gender"].isin(["Man", "Woman"])]
total = smf.ols("salary ~ C(gender, Treatment('Man'))", s).fit()
within = smf.ols("salary ~ C(gender, Treatment('Man')) + department + education + tenure_years", s).fit()
k = "C(gender, Treatment('Man'))[T.Woman]"
for name, m in (("total", total), ("within", within)):
    print(name, round(m.params[k]), m.conf_int().loc[k].round(0).tolist(), round(m.pvalues[k], 3))
# Draw the DAG at dagitty.net
