import pandas as pd, numpy as np, semopy
from statsmodels.multivariate.factor import Factor
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
d["JS3r"] = 6 - d["JS3"]
items = ["JS1", "JS2", "JS3r", "JS4", "JS5"] + [f"EN{i}" for i in range(1, 7)] + [f"OC{i}" for i in range(1, 5)]
A = d[d.sample_half == "A"][items].dropna(); B = d[d.sample_half == "B"][items].dropna()
def efa(x, k, rotation="oblimin"):
    """Maximum-likelihood EFA; returns loadings and factor correlations."""
    r = Factor(x, n_factor=k, method="ml").fit(); r.rotate(rotation)
    L = np.real(r.loadings); T = np.real(r.rotation_matrix)
    sign = np.sign(L.sum(axis=0)); L = L * sign                 # make loadings positive
    phi = (T.T @ T) * np.outer(sign, sign)
    return pd.DataFrame(L, index=x.columns).round(2), pd.DataFrame(phi).round(2)
L, phi = efa(A, 3); print(L.where(L.abs() >= .3, ""))      # EFA on half A
m = semopy.Model("""JS =~ JS1 + JS2 + JS3r + JS4 + JS5
EN =~ EN1 + EN2 + EN3 + EN4 + EN5 + EN6
OC =~ OC1 + OC2 + OC3 + OC4"""); m.fit(B)                        # CFA on half B
print(semopy.calc_stats(m)[["chi2", "DoF", "chi2 p-value", "CFI", "TLI", "RMSEA"]].T)
