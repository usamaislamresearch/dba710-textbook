import pandas as pd, pingouin as pg, statsmodels.formula.api as smf
p = pd.read_csv("DBA710_Practice_Set.csv")
print(pg.mediation_analysis(data=p, x="training_hours", m="self_efficacy", y="performance_score",
                            n_boot=5000, seed=710))           # a, b, direct, indirect with bootstrap CI
# Note: the "Y ~ self_efficacy" row is the simple M -> Y link; b in the book (5.63) controls for X
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
s = d[d["salary"] < 200000]
m0 = smf.ols("salary ~ department + tenure_years", s).fit()
m1 = smf.ols("salary ~ department * tenure_years", s).fit()
print(m1.compare_f_test(m0))                                 # interaction test (F, p, df)
for dep, g in s.groupby("department"):                       # simple slopes
    f = smf.ols("salary ~ tenure_years", g).fit()
    print(dep, round(f.params["tenure_years"]), f.conf_int().loc["tenure_years"].round(0).tolist())
# Sensitivity check: the interaction without the 41-year tenure record
s2 = s[s["employee_id"] != "E1071"]
print(smf.ols("salary ~ department * tenure_years", s2).fit().compare_f_test(
    smf.ols("salary ~ department + tenure_years", s2).fit()))
