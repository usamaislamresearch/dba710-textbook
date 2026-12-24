import numpy as np, matplotlib.pyplot as plt
from statsmodels.stats.power import TTestIndPower, TTestPower
print(TTestIndPower().solve_power(effect_size=0.5, power=0.8, alpha=0.05))   # N per group
print(TTestPower().solve_power(effect_size=0.3, power=0.8, alpha=0.05))      # paired
ns = np.arange(10, 201)
plt.plot(ns, TTestIndPower().power(effect_size=0.5, nobs1=ns, alpha=0.05))
plt.axhline(0.8, ls="--"); plt.xlabel("N per group"); plt.ylabel("Power"); plt.show()
