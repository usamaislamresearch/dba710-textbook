d <- read.csv("DBA710_Employee_Survey.csv", na.strings = c("", "NA"))
spread <- function(x) c(sd = sd(x, na.rm = TRUE), var = var(x, na.rm = TRUE),
  min = min(x, na.rm = TRUE), max = max(x, na.rm = TRUE),
  range = diff(range(x, na.rm = TRUE)), IQR = IQR(x, na.rm = TRUE),
  quantile(x, c(.25, .5, .75), na.rm = TRUE))
round(sapply(d[, c("salary", "engagement_mean", "absences")], spread), 2)
quantile(d$salary, seq(.1, .9, .1), na.rm = TRUE)          # deciles
aggregate(salary ~ department, d, function(x) round(spread(x)))  # by department
boxplot(salary ~ department, d, las = 2)
stripchart(salary ~ department, d, vertical = TRUE, method = "jitter",
           add = TRUE, pch = 16, cex = .4)
