import numpy as np, pingouin as pg
from scipy import stats
from statsmodels.stats.power import TTestIndPower
pw = TTestIndPower()
print(pw.solve_power(effect_size=0.4, power=0.8, alpha=0.05))
print(pw.solve_power(effect_size=0.4, power=0.9, alpha=0.05))
print(pw.solve_power(effect_size=0.4, power=0.8, alpha=0.05, alternative="larger"))
print(pg.power_corr(r=0.20, power=0.80))                    # correlation
def n_regression(f2, k, power=0.8, alpha=0.05):              # regression with k predictors
    for n in range(k + 3, 5000):
        crit = stats.f.ppf(1 - alpha, k, n - k - 1)
        if 1 - stats.ncf.cdf(crit, k, n - k - 1, f2 * n) >= power: return n
print(n_regression(0.15 / 0.85, k=4))
