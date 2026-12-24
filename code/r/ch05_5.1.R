library(pwr)
# Power of a two-group t-test for a medium effect with 64 per group
pwr.t.test(d = 0.5, n = 64, sig.level = 0.05)
# Power demonstration: power rises with the effect size
curve(pwr.t.test(d = x, n = 64)$power, 0.05, 1, xlab = "Effect size d", ylab = "Power")
