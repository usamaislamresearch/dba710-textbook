d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
a <- aggregate(cbind(job_sat_mean, engagement_mean) ~ department, d, mean)
a[-1] <- round(a[-1], 2); a
colSums(is.na(d))[colSums(is.na(d)) > 0]          # missing values per variable
