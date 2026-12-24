library(pwr)
pwr.t.test(d = 0.5, power = 0.8, sig.level = 0.05)          # N per group
pwr.t.test(d = 0.3, power = 0.8, type = "paired")          # the paired advantage
ns <- 10:200
plot(ns, sapply(ns, function(n) pwr.t.test(d = 0.5, n = n)$power), type = "l",
     xlab = "N per group", ylab = "Power"); abline(h = .8, lty = 2)
