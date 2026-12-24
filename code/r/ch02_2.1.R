d <- read.csv("DBA710_Employee_Survey.csv", na.strings = c("", "NA"))
mode_of <- function(x) { t <- table(x); names(t)[which.max(t)] }
sapply(d[, c("salary", "engagement_mean", "absences")], function(x)
  c(mean = mean(x, na.rm = TRUE), median = median(x, na.rm = TRUE),
    mode = as.numeric(mode_of(x))))
