d <- read.csv("DBA710_Employee_Survey.csv", na.strings = c("", "NA"))
ci_mean <- function(x) { x <- na.omit(x); se <- sd(x) / sqrt(length(x))
  t <- qt(.975, length(x) - 1)
  c(mean = mean(x), se = se, lower = mean(x) - t * se, upper = mean(x) + t * se) }
round(sapply(d[, c("engagement_mean", "salary", "absences")], ci_mean), 2)
