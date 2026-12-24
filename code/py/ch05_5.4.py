import pingouin as pg
# Smallest effect detectable with 334 and 66 per group at 80% power
print(pg.power_ttest2n(nx=334, ny=66, power=0.8))
