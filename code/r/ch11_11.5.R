library(MASS)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
x <- na.omit(d[, c("left_company", "job_sat_mean", "engagement_mean", "training_hours")])
l <- lda(left_company ~ job_sat_mean + engagement_mean + training_hours, x)
l                                                     # group means and coefficients
pr <- predict(l)
round(cor(pr$x, x[, -1]), 2)                          # structure coefficients
table(predicted = pr$class, actual = x$left_company); mean(pr$class == x$left_company)
