d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
svg("satisfaction_by_arrangement.svg", width = 7, height = 4.5)   # sharp on slides
boxplot(job_sat_mean ~ remote_status, d, ylim = c(1, 5),
        main = "Job satisfaction by work arrangement")
dev.off()
