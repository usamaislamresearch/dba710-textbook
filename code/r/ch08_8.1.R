d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
t.test(engagement_mean ~ promoted, d, var.equal = TRUE)      # Student's t
m <- lm(engagement_mean ~ factor(promoted), d)               # the same as a regression
summary(m); confint(m)
