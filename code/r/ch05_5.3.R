library(pwr)
pwr.t.test(d = 0.4, power = 0.8)
pwr.t.test(d = 0.4, power = 0.9)
pwr.t.test(d = 0.4, power = 0.8, alternative = "greater")
pwr.r.test(r = 0.20, power = 0.80)                         # correlation
pwr.f2.test(u = 4, f2 = 0.15 / (1 - 0.15), power = 0.8)    # regression, 4 predictors: n = v + 5
