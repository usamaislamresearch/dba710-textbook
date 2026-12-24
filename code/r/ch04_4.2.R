d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
v <- c("training_hours", "performance_rating", "engagement_mean",
       "job_sat_mean", "salary", "manager_rating")
round(cor(d[v], use = "pairwise", method = "pearson"), 2)
round(cor(d[v], use = "pairwise", method = "spearman"), 2)
round(cor(d[v], use = "pairwise", method = "kendall"), 2)
cor.test(d$training_hours, d$performance_rating)                    # r, CI, p
cor.test(d$training_hours, d$performance_rating, method = "spearman", exact = FALSE)
library(psych); corPlot(d[v], numbers = TRUE)
plot(jitter(performance_rating) ~ training_hours, d); abline(lm(performance_rating ~ training_hours, d))
