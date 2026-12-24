import pandas as pd, numpy as np, matplotlib.pyplot as plt
from scipy import stats
from statsmodels.multivariate.factor import Factor
d = pd.read_csv("DBA710_Employee_Survey_clean.csv")
d["JS3r"] = 6 - d["JS3"]
items = ["JS1", "JS2", "JS3r", "JS4", "JS5"] + [f"EN{i}" for i in range(1, 7)] + [f"OC{i}" for i in range(1, 5)]
x = d[items].dropna(); n, p = x.shape; R = x.corr().values
Ri = np.linalg.inv(R); P = -Ri / np.sqrt(np.outer(np.diag(Ri), np.diag(Ri)))
off = ~np.eye(p, dtype=bool)
print("KMO", round((R[off]**2).sum() / ((R[off]**2).sum() + (P[off]**2).sum()), 2))
chi2 = -(n - 1 - (2 * p + 5) / 6) * np.log(np.linalg.det(R)); df = p * (p - 1) / 2
print("Bartlett chi2", round(chi2), "df", df, "p", stats.chi2.sf(chi2, df))
ev = np.linalg.eigvalsh(R)[::-1]
rng = np.random.default_rng(710)                       # parallel analysis
sim = np.mean([np.linalg.eigvalsh(np.corrcoef(rng.normal(size=(n, p)), rowvar=False))[::-1]
               for _ in range(100)], axis=0)
print("eigenvalues", ev.round(2)); print("factors to keep", int((ev > sim).sum()))
plt.plot(ev, "o-", label="data"); plt.plot(sim, "--", label="random"); plt.legend(); plt.show()
def efa(x, k, rotation="oblimin"):
    """Maximum-likelihood EFA; returns loadings and factor correlations."""
    r = Factor(x, n_factor=k, method="ml").fit(); r.rotate(rotation)
    L = np.real(r.loadings); T = np.real(r.rotation_matrix)
    sign = np.sign(L.sum(axis=0)); L = L * sign                 # make loadings positive
    phi = (T.T @ T) * np.outer(sign, sign)
    return pd.DataFrame(L, index=x.columns).round(2), pd.DataFrame(phi).round(2)
L, phi = efa(x, 3)
print(L.where(L.abs() >= 0.3, ""))
print(phi)                                             # factor correlations
