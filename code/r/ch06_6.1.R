library(psych)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
js <- d[, paste0("JS", 1:5)]
alpha(js, check.keys = FALSE)$total          # before reversing JS3
a <- alpha(js, keys = c("JS3"))              # JS3 reversed
a$total; a$alpha.drop; a$item.stats[, c("r.drop", "mean", "sd")]
omega(js, nfactors = 1, key = c(1, 1, -1, 1, 1), plot = FALSE)$omega.tot
alpha(d[, paste0("EN", 1:6)])$total
alpha(d[, paste0("OC", 1:4)])$total
d$oc_mean <- rowMeans(d[, paste0("OC", 1:4)], na.rm = TRUE)
