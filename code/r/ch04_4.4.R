d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
# Binomial test against the 15% benchmark
binom.test(sum(d$left_company == 1), nrow(d), p = 0.15)
# Goodness of fit: are the exit reasons equally common?
tab <- table(d$exit_reason)
gof <- chisq.test(tab); gof; gof$expected
sqrt(gof$statistic / sum(tab))                # Cohen's w
# Two proportions: promoted vs not
t2 <- table(promoted = d$promoted, left = d$left_company)
round(100 * prop.table(t2, 1), 1)
prop.test(t2[, "1"], rowSums(t2), correct = FALSE)        # difference in proportions
rr <- prop.table(t2, 1)[, "1"]; rr["1"] / rr["0"]         # relative risk
