library(boot)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
t <- subset(d, remote_status %in% c("Remote", "On-site") & !is.na(training_hours))
med_diff <- function(x, i) { y <- x[i, ]
  median(y$training_hours[y$remote_status == "Remote"]) -
  median(y$training_hours[y$remote_status == "On-site"]) }
set.seed(710)
b <- boot(t, med_diff, R = 5000, strata = factor(t$remote_status))
b$t0; boot.ci(b, type = c("perc", "bca"))
r_fun <- function(x, i) cor(x$job_sat_mean[i], x$engagement_mean[i])
set.seed(710); boot.ci(boot(d, r_fun, R = 5000), type = "perc")
