d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
boxplot(job_sat_mean ~ remote_status, d, ylim = c(1, 5))
stripchart(job_sat_mean ~ remote_status, d, vertical = TRUE, method = "jitter",
           add = TRUE, pch = 16, cex = .4)
plot(engagement_mean ~ job_sat_mean, d); abline(lm(engagement_mean ~ job_sat_mean, d), lwd = 2)
# Funnel plot of store turnover
st <- aggregate(left_company ~ store_id, d, function(x) c(n = length(x), rate = mean(x)))
st <- do.call(data.frame, st); names(st) <- c("store", "n", "rate")
p0 <- mean(d$left_company); n <- 1:15
plot(st$n, st$rate, xlab = "Employees surveyed", ylab = "Turnover rate", pch = 16)
abline(h = p0); lines(n, p0 + 1.96 * sqrt(p0 * (1 - p0) / n), lty = 2)
lines(n, pmax(0, p0 - 1.96 * sqrt(p0 * (1 - p0) / n)), lty = 2)
text(st$n, st$rate, ifelse(st$rate > p0 + 1.96 * sqrt(p0 * (1 - p0) / st$n), st$store, ""), pos = 3)
