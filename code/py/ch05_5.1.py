import numpy as np, matplotlib.pyplot as plt
from statsmodels.stats.power import TTestIndPower
pw = TTestIndPower()
print(pw.power(effect_size=0.5, nobs1=64, alpha=0.05))
ds = np.linspace(0.05, 1, 50)
plt.plot(ds, pw.power(effect_size=ds, nobs1=64, alpha=0.05))
plt.xlabel("Effect size d"); plt.ylabel("Power"); plt.show()
