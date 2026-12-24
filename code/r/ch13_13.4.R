library(BayesFactor)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
h <- subset(d, remote_status %in% c("Hybrid", "On-site"))
h$remote_status <- factor(h$remote_status)
t.test(engagement_mean ~ remote_status, h, var.equal = TRUE)
bf <- ttestBF(formula = engagement_mean ~ remote_status, data = h, rscale = 0.707)
bf; 1 / extractBF(bf)$bf                                # BF10 and BF01
p <- read.csv("DBA710_Practice_Set.csv")
ttestBF(x = p$satisfaction_after, y = p$satisfaction_before, paired = TRUE)
