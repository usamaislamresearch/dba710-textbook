d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$oc_mean <- rowMeans(d[, paste0("OC", 1:4)], na.rm = TRUE)
v <- c("job_sat_mean", "engagement_mean", "oc_mean", "salary",
       "performance_rating", "left_company")
round(cor(d[v], use = "pairwise"), 2)
psych::corr.test(d[v])$p                      # significance
boxplot(job_sat_mean ~ left_company, d, names = c("Stayed", "Left"))
